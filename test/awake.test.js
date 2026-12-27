const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { EventEmitter } = require("node:events");
const { Awake, loadSurely } = require("../app/awake");

function setup(t) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "awake-"));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  let time = 1000;
  const now = () => time;
  const wait = async (ms) => void (time += ms);
  const open = (pid) => new Awake(folder, { now, pid });
  return { open, wait, folder, tick: (ms) => (time += ms) };
}

test("a start counts as good only when somebody could see it", (t) => {
  const { open } = setup(t);
  assert.equal(open(1).starting(), 0);
  assert.equal(open(2).starting(), 1);
  const third = open(3);
  assert.equal(third.starting(), 2);
  third.seen();
  assert.equal(open(4).starting(), 0);
});

test("a second click learns whether the open app shows itself", async (t) => {
  const { open, wait, tick } = setup(t);
  const first = open(1);
  first.starting();
  first.seen();
  tick(5000);
  const second = open(2);
  // It was visible once, but that says nothing about now.
  assert.equal(await second.answers(6000, { wait }), false);
  const answered = second.answers(18000, {
    wait: async (ms) => (await wait(ms), first.seen()),
  });
  assert.equal(await answered, true);
});

test("a slow start isn’t ended and begun again", async (t) => {
  const { open, wait, tick } = setup(t);
  const slow = open(1);
  slow.starting();
  tick(4000);
  let waited = 0;
  const answered = open(2).answers(5000, {
    wait: async (ms) => {
      await wait(ms);
      waited += ms;
      if (waited === 90000) slow.seen([60000, 100, 200, 300, 400]);
    },
  });
  assert.equal(await answered, true);
  assert.equal(waited, 90000);
  // One that never gets there is given up in the end.
  const stuck = open(3);
  stuck.starting();
  waited = 0;
  const count = async (ms) => (await wait(ms), (waited += ms));
  assert.equal(await open(4).answers(1e9, { wait: count }), false);
  assert.equal(waited, 180000);
});

test("a second click knows that the first one is still starting", (t) => {
  const { open, tick } = setup(t);
  const alive = () => true;
  assert.equal(open(2).onTheWay({ alive }), false);
  const first = open(1);
  first.starting();
  assert.equal(open(2).onTheWay({ alive }), true);
  assert.equal(first.onTheWay({ alive }), false);
  // It was closed in the middle of its start.
  assert.equal(open(2).onTheWay({ alive: () => false }), false);
  first.seen();
  assert.equal(open(2).onTheWay({ alive }), false);
  first.starting();
  tick(180000);
  assert.equal(open(2).onTheWay({ alive }), false);
  open(process.pid).starting();
  assert.equal(open(2).onTheWay(), true);
  open(99999999).starting();
  assert.equal(open(2).onTheWay(), false);
});

test("a start that shows its error isn’t waited for", async (t) => {
  const { open, wait } = setup(t);
  open(1).starting();
  open(1).failed();
  let waits = 0;
  const count = (ms) => (waits++, wait(ms));
  assert.equal(await open(2).answers(1000, { wait: count }), false);
  assert.equal(waits, 0);
  assert.equal(open(2).starting(), 1);
  assert.equal(open(2).read().failed, undefined);
});

test("only this very program is ended, and never itself", async (t) => {
  const { open } = setup(t);
  open(41).starting();
  const killed = [];
  const kill = (...args) => killed.push(args);
  const program = "/apps/electron";
  const end = (found, awake = open(2)) =>
    awake.end({ program, kill, look: async () => found });
  assert.equal(await end(""), false);
  assert.equal(await end("/usr/bin/other"), false);
  assert.equal(await end("/elsewhere/electron"), false);
  assert.equal(await end(program, open(41)), false);
  assert.deepEqual(killed, []);
  assert.equal(await end(program), true);
  assert.deepEqual(killed, [[41, "SIGKILL"]]);
});

test("the times of a start stay until the next one", (t) => {
  const { open } = setup(t);
  const app = open(1);
  app.starting();
  app.seen([900, 120, 300, 40]);
  app.seen();
  assert.deepEqual(open(2).read().took, [900, 120, 300, 40]);
  open(2).starting();
  assert.equal(open(2).read().took, undefined);
  open(2).seen(["C:/Users"]);
  assert.equal(open(2).read().took, undefined);
});

test("a broken or missing file doesn’t stop a start", (t) => {
  const { open, folder } = setup(t);
  assert.deepEqual(open(1).read(), { pid: null, at: 0, tries: 0 });
  fs.writeFileSync(path.join(folder, "awake.json"), '{"pid":"rm","at":');
  assert.equal(open(1).starting(), 0);
});

test("a page that gets lost at the start is loaded again", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const page = () => {
    const win = { webContents: new EventEmitter(), isDestroyed: () => false };
    const seen = { loads: 0, lost: 0, crashed: 0 };
    loadSurely(win, async () => void seen.loads++, {
      patience: [10, 20],
      lost: () => seen.lost++,
      crashed: () => seen.crashed++,
    });
    return { seen, say: (...args) => win.webContents.emit(...args) };
  };
  const good = page();
  good.say("did-finish-load");
  t.mock.timers.tick(100);
  assert.deepEqual(good.seen, { loads: 1, lost: 0, crashed: 0 });

  const late = page();
  t.mock.timers.tick(10);
  assert.equal(late.seen.loads, 2);
  late.say("did-finish-load");
  t.mock.timers.tick(100);
  assert.deepEqual(late.seen, { loads: 2, lost: 0, crashed: 0 });

  const never = page();
  t.mock.timers.tick(10);
  t.mock.timers.tick(20);
  assert.deepEqual(never.seen, { loads: 2, lost: 1, crashed: 0 });

  // One that crashes later comes back, but not for ever.
  for (let i = 0; i < 6; i++)
    good.say("render-process-gone", {}, { reason: "crashed" });
  good.say("render-process-gone", {}, { reason: "clean-exit" });
  assert.deepEqual(good.seen, { loads: 4, lost: 0, crashed: 3 });
});
