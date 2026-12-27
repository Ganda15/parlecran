const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { Awake } = require("../app/awake");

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

test("a broken or missing file doesn’t stop a start", (t) => {
  const { open, folder } = setup(t);
  assert.deepEqual(open(1).read(), { pid: null, at: 0, tries: 0 });
  fs.writeFileSync(path.join(folder, "awake.json"), '{"pid":"rm","at":');
  assert.equal(open(1).starting(), 0);
});
