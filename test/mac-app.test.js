const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const { join } = require("node:path");
const { MacApp, identity, needed } = require("../scripts/mac-app");

// The lines that matter from the file inside Electron 45.
const plist = `<plist version="1.0">
<dict>
	<key>CFBundleDisplayName</key>
	<string>Electron</string>
	<key>CFBundleExecutable</key>
	<string>Electron</string>
	<key>CFBundleIconFile</key>
	<string>electron.icns</string>
	<key>CFBundleIdentifier</key>
	<string>com.github.Electron</string>
	<key>CFBundleName</key>
	<string>Electron</string>
	<key>NSMicrophoneUsageDescription</key>
	<string>This app needs access to the microphone</string>
</dict>
</plist>
`;
const value = (text, key) =>
  new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`).exec(text)?.[1];

function computer(t) {
  const folder = fs.mkdtempSync(join(os.tmpdir(), "parlecran mac "));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  const root = join(folder, "Downloads", "parlecran-main");
  const engine = join(root, "node_modules/electron/dist/Electron.app");
  const write = (file, text) => {
    fs.mkdirSync(join(file, ".."), { recursive: true });
    fs.writeFileSync(file, text);
  };
  write(join(engine, "Contents/Info.plist"), plist);
  write(join(engine, "Contents/MacOS/Electron"), "engine");
  write(join(root, "app/main.js"), "one");
  write(join(root, "app/controls/mac.js"), "one");
  write(join(root, "assets/icon.icns"), "icon");
  write(join(root, "node_modules/ws/index.js"), "ws");
  write(join(root, "node_modules/prettier/index.js"), "no");
  write(join(root, "package.json"), '{"version":"0.1.14"}');
  write(
    join(root, "package-lock.json"),
    JSON.stringify({
      packages: {
        "": {},
        "node_modules/ws": {},
        "node_modules/@koromix/koffi-win32-x64": { optional: true },
        "node_modules/prettier": { dev: true },
      },
    }),
  );
  const calls = [];
  const state = { broken: null, version: "45.7.0" };
  const run = (program, args) => {
    calls.push([program, ...args]);
    if (program === state.broken) throw Error("no " + program);
    if (program === "/usr/bin/ditto")
      fs.cpSync(args[0], args[1], { recursive: true });
  };
  const make = () =>
    new MacApp({ root, engine, home: folder, version: state.version, run });
  const signed = () =>
    calls.filter(([program]) => program.endsWith("codesign"));
  return { folder, root, write, calls, state, make, signed };
}

test("the Mac app has its own name, icon and reason for the microphone", () => {
  const text = identity(plist);
  assert.equal(value(text, "CFBundleName"), "Parlecran");
  assert.equal(value(text, "CFBundleDisplayName"), "Parlecran");
  assert.equal(
    value(text, "CFBundleIdentifier"),
    "app.parlecran.desktop.source",
  );
  assert.equal(value(text, "CFBundleIconFile"), "parlecran.icns");
  assert.match(value(text, "NSMicrophoneUsageDescription"), /Parlecran/);
  // Electron finds its helpers by this name.
  assert.equal(value(text, "CFBundleExecutable"), "Electron");
  // Another Electron could name things differently. Better to stop there.
  assert.throws(() => identity("<dict></dict>"), /CFBundle/);
});

test("only what the app uses is copied", (t) => {
  const { root } = computer(t);
  assert.deepEqual(needed(root), ["node_modules/ws"]);
});

test("the Mac app runs outside Downloads and is signed last", async (t) => {
  const mac = computer(t);
  const app = mac.make();
  assert.equal(app.bundle, join(mac.folder, "Applications/Parlecran.app"));
  assert.deepEqual(await app.install(), { program: true, bundle: true });
  const has = (...file) => fs.existsSync(join(app.program, ...file));
  assert.ok(app.program.startsWith(join(mac.folder, "Library")));
  assert.ok(has("app/controls/mac.js") && has("node_modules/ws/index.js"));
  assert.ok(has("package.json") && has("assets/icon.icns"));
  assert.ok(!has("node_modules/prettier") && !has("node_modules/electron"));
  const inside = (file) =>
    fs.readFileSync(join(app.bundle, "Contents", file), "utf8");
  assert.equal(value(inside("Info.plist"), "CFBundleName"), "Parlecran");
  assert.equal(inside("Resources/parlecran.icns"), "icon");
  assert.equal(
    JSON.parse(inside("Resources/app/package.json")).version,
    undefined,
  );
  const programs = mac.calls.map(([program]) => program.split("/").pop());
  assert.deepEqual(programs, ["ditto", "xattr", "codesign", "codesign"]);
  assert.ok(mac.calls[3].includes("--verify"));
  assert.equal(app.executable, join(app.bundle, "Contents/MacOS/Electron"));
});

test("an update keeps the signed app, so the permissions stay", async (t) => {
  const mac = computer(t);
  await mac.make().install();
  assert.deepEqual(await mac.make().install(), {
    program: false,
    bundle: false,
  });
  mac.calls.length = 0;
  mac.write(join(mac.root, "app/main.js"), "two");
  let ended = 0;
  const end = async () => void ended++;
  assert.deepEqual(await mac.make().install({ end }), {
    program: true,
    bundle: false,
  });
  // The open one would mix old and new files.
  assert.equal(ended, 1);
  assert.deepEqual(mac.calls, []);
  const { program } = mac.make();
  assert.equal(fs.readFileSync(join(program, "app/main.js"), "utf8"), "two");
  assert.ok(!fs.existsSync(program + ".old"));
});

test("a new engine makes a new app and forgets its old permissions", async (t) => {
  const mac = computer(t);
  await mac.make().install();
  mac.calls.length = 0;
  mac.state.version = "46.0.0";
  assert.equal((await mac.make().install()).bundle, true);
  const resets = mac.calls.filter(([program]) => program.endsWith("tccutil"));
  assert.deepEqual(
    resets.map(([, action, list, id]) => [action, list, id]),
    ["Accessibility", "ScreenCapture", "Microphone"].map((list) => [
      "reset",
      list,
      "app.parlecran.desktop.source",
    ]),
  );
});

test("an app that can't be signed is never left behind", async (t) => {
  const mac = computer(t);
  mac.state.broken = "/usr/bin/codesign";
  const app = mac.make();
  await assert.rejects(app.install(), /xcode-select --install/);
  assert.ok(!fs.existsSync(app.bundle));
  // The next try starts again.
  mac.state.broken = null;
  assert.equal((await mac.make().install()).bundle, true);
});
