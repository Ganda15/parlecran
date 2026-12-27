const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { launch, shortcut, awakeFolder } = require("../scripts/launch");

test("the desktop icon starts this folder, whatever its name", () => {
  const calls = [];
  const run = (...args) => (calls.push(args), { status: 0 });
  assert.equal(shortcut("C:\\my apps\\electron.exe", run, "linux"), false);
  assert.equal(calls.length, 0);
  assert.equal(shortcut("C:\\my apps\\electron.exe", run, "win32"), true);
  const [program, args, { env }] = calls[0];
  assert.equal(program, "powershell.exe");
  // Double quotes would need escaping on the way to PowerShell.
  assert.doesNotMatch(args.at(-1), /my apps|"/);
  assert.equal(env.PERSO_PROGRAM, "C:\\my apps\\electron.exe");
  assert.match(env.PERSO_ICON, /icon\.ico$/);
});

test("starting waits until somebody can see the app", async () => {
  const start = (code) => () => {
    const child = new EventEmitter();
    child.unref = () => {};
    if (code !== undefined) setImmediate(() => child.emit("exit", code));
    return child;
  };
  const awake = (shown) => ({
    answers: async () => (await new Promise((r) => setTimeout(r, 20)), shown),
  });
  assert.equal(await launch("app", start(), { awake: awake(true) }), true);
  // A second start ends at once. The first one shows itself.
  assert.equal(await launch("app", start(0), { awake: awake(true) }), true);
  assert.equal(await launch("app", start(), { awake: awake(false) }), false);
  await assert.rejects(
    launch("app", start(1), { awake: awake(true) }),
    /code 1/,
  );
});

test("the starter reads where the app writes", () => {
  const win = awakeFolder({ APPDATA: "/data" }, "win32");
  assert.match(win, /data.Parlecran$/);
  assert.match(awakeFolder({ HOME: "/h" }, "darwin"), /Support.Parlecran$/);
  assert.match(awakeFolder({ HOME: "/h" }, "linux"), /config.Parlecran$/);
});
