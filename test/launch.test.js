const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { launch, shortcut } = require("../scripts/launch");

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

test("starting reports an app that closes at once, not a second start", async () => {
  const start = (code) => () => {
    const child = new EventEmitter();
    child.unref = () => {};
    if (code !== undefined) setImmediate(() => child.emit("exit", code));
    return child;
  };
  await launch("electron", start(), 5);
  await launch("electron", start(0), 1000);
  await assert.rejects(launch("electron", start(1), 1000), /code 1/);
});
