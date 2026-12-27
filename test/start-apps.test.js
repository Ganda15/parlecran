const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { StartApps, startApps } = require("../app/start-apps");
const { local, validate } = require("../app/commands");

const found = [
  { Name: "Perplexity - Ask Anything", AppID: "ai.perplexity.comet" },
  { Name: "Claude", AppID: "Claude_pzs8sxrjxfjjc!Claude" },
  { Name: "7-Zip File Manager", AppID: "{6D809377}\\7-Zip\\7zFM.exe" },
  { Name: "Photo Editor", AppID: "a" },
  { Name: "Photo Viewer", AppID: "b" },
  { Name: "Windows PowerShell", AppID: "{1AC14E77}\\powershell.exe" },
  { Name: "Invite de commandes", AppID: "{1AC14E77}\\cmd.exe" },
  { Name: "Registry Editor", AppID: "regedit" },
  { Name: "Uninstall Claude", AppID: "u" },
  { Name: "Help", AppID: "https://example.org/help" },
  { Name: "Odd", AppID: 'x" /c calc' },
];
function options(extra) {
  return {
    platform: "win32",
    env: { SystemRoot: "C:\\Windows" },
    execFile: (file, args, _, done) => done(null, JSON.stringify(found)),
    ...extra,
  };
}

test("any app of the Start menu opens by name, also a shorter one", async () => {
  const apps = new StartApps(options());
  assert.equal(apps.find("Claude"), null);
  await apps.load();
  assert.equal(apps.find("claude").id, found[1].AppID);
  assert.equal(apps.find("Perplexity").id, found[0].AppID);
  assert.equal(apps.find("7 zip").id, found[2].AppID);
  // Two could be meant, so neither opens.
  assert.equal(apps.find("Photo"), null);
  assert.equal(
    apps.find("Perplexity", { exact: true }).url.slice(0, 8),
    "https://",
  );
  assert.equal(apps.find("Chat GPT").url, "https://chatgpt.com/");
  assert.equal(apps.find("gpt").name, "ChatGPT");
});

test("terminals, system tools and odd entries never open", async () => {
  const apps = new StartApps(options());
  await apps.load();
  for (const name of [
    "Windows PowerShell",
    "Invite de commandes",
    "cmd",
    "Registry Editor",
    "Uninstall Claude",
    "Help",
    "Odd",
    "constructor",
    "claude and type hello",
    "C:\\Windows\\regedit.exe",
  ])
    assert.equal(apps.find(name), null, name);
});

test("an app launches by its ID, without a shell", async () => {
  const calls = [];
  const spawn = (...args) => {
    calls.push(args);
    const child = new EventEmitter();
    child.unref = () => {};
    queueMicrotask(() => child.emit("spawn"));
    return child;
  };
  const apps = new StartApps(options({ spawn }));
  await apps.load();
  await apps.open(apps.find("claude"));
  const [file, args, { shell }] = calls[0];
  assert.equal(file, "C:\\Windows\\explorer.exe");
  assert.deepEqual(args, ["shell:AppsFolder\\" + found[1].AppID]);
  assert.equal(shell, false);
});

test("typed commands and AI plans use the same list", async (t) => {
  const before = { ...startApps };
  t.after(() => Object.assign(startApps, before));
  Object.assign(startApps, options());
  await startApps.load();
  const step = { action: "open", text: "Claude" };
  assert.deepEqual(local("Open Claude", "en", "win32"), step);
  assert.deepEqual(local("Ouvre Claude", "fr", "win32"), step);
  assert.deepEqual(local("open 7-zip file manager", "en", "win32"), {
    action: "open",
    text: "7-Zip File Manager",
  });
  assert.equal(local("open claude", "en", "linux"), undefined);
  assert.equal(local("open claude and type hello", "en", "win32"), undefined);
  assert.deepEqual(validate([{ action: "open", text: "perplexity" }]), [
    { action: "open", text: "Perplexity - Ask Anything" },
  ]);
  assert.throws(
    () => validate([{ action: "open", text: "PowerShell" }]),
    /Unsupported app/,
  );
});

test("“Open Claude” works when speech recognition writes another word", async () => {
  const apps = new StartApps(options());
  await apps.load();
  for (const name of ["cloud", "Claud", "clode", "Clawd"])
    assert.equal(apps.find(name)?.name, "Claude", name);
  const cloud = { Name: "Cloud", AppID: "c" };
  const both = new StartApps(
    options({
      execFile: (file, args, _, done) =>
        done(null, JSON.stringify([...found, cloud])),
    }),
  );
  await both.load();
  assert.equal(both.find("cloud").name, "Cloud");
});

test("a developer tool with a longer name doesn't open instead of Claude", async () => {
  const only = [{ Name: "Claude Code URL Handler", AppID: "x" }];
  const apps = new StartApps(
    options({
      execFile: (file, args, _, done) => done(null, JSON.stringify(only)),
    }),
  );
  await apps.load();
  assert.equal(apps.find("Claude").url, "https://claude.ai/");
  assert.equal(apps.find("Claude Code").id, "x");
});

test("on a Mac, apps come from the Applications folders", async () => {
  const calls = [];
  const folders = {
    "/Applications": ["Claude.app", "Perplexity.app", ".hidden.app", "a.txt"],
    "/Applications/Utilities": ["Terminal.app"],
    "/Users/me/Applications": ["iTerm.app", "Notion.app"],
  };
  const apps = new StartApps({
    platform: "darwin",
    env: { HOME: "/Users/me" },
    readdir: (folder) => {
      if (!folders[folder]) throw Error("ENOENT");
      return folders[folder];
    },
    spawn: (...args) => {
      calls.push(args);
      const child = new EventEmitter();
      child.unref = () => {};
      queueMicrotask(() => child.emit("spawn"));
      return child;
    },
  });
  await apps.load();
  assert.deepEqual(
    apps.apps.map((app) => app.name),
    ["Claude", "Perplexity", "Notion"],
  );
  await apps.open(apps.find("claude"));
  assert.deepEqual(calls[0].slice(0, 2), [
    "/usr/bin/open",
    ["-a", "/Applications/Claude.app"],
  ]);
  assert.equal(calls[0][2].shell, false);
  assert.equal(apps.find("Terminal"), null);
});
