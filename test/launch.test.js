const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const {
  launch,
  shortcut,
  awakeFolder,
  opening,
  reason,
} = require("../scripts/launch");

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
  const start = (code, signal) => () => {
    const child = new EventEmitter();
    child.unref = () => {};
    if (code !== undefined)
      setImmediate(() => child.emit("exit", code, signal));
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
  // Linux ends a program that gives up with a signal, and there is no code.
  await assert.rejects(
    launch("app", start(null, "SIGTRAP"), { awake: awake(false) }),
    /SIGTRAP/,
  );
});

test("a Linux that blocks the sandbox is explained in both languages", () => {
  const text =
    "FATAL: The SUID sandbox helper binary was found, but is not configured " +
    "correctly. You need to make sure that /h/chrome-sandbox is owned by root.";
  const [french, english] = reason(text, "linux");
  assert.match(french, /Linux bloque .*docs\/linux\.md/);
  assert.match(english, /Linux blocks .*docs\/linux\.md/);
  // The advice never is to run without that protection.
  assert.doesNotMatch(french + english, /no-sandbox/);
  assert.equal(reason("Some other fault", "linux"), undefined);
  assert.equal(reason(text, "win32"), undefined);
});

test("the starter reads where the app writes", () => {
  const win = awakeFolder({ APPDATA: "/data" }, "win32");
  assert.match(win, /data.Parlecran$/);
  assert.match(awakeFolder({ HOME: "/h" }, "darwin"), /Support.Parlecran$/);
  assert.match(awakeFolder({ HOME: "/h" }, "linux"), /config.Parlecran$/);
});

test("on a Mac, Finder's way opens the app, not Terminal", async () => {
  const { program, args } = opening("/h/Parlecran.app", "/h/log.txt");
  const calls = [];
  const start = (...call) => {
    calls.push(call);
    const child = new EventEmitter();
    child.unref = () => {};
    setImmediate(() => child.emit("exit", 0));
    return child;
  };
  const awake = { answers: async () => true };
  assert.equal(await launch(program, start, { awake, args }), true);
  assert.equal(calls[0][0], "/usr/bin/open");
  // -n: a second start tells the open one to show itself.
  assert.deepEqual(calls[0][1], [
    "-n",
    "--stderr",
    "/h/log.txt",
    "/h/Parlecran.app",
  ]);
});
