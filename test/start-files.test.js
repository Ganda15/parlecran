const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const root = join(__dirname, "..");
const read = (file) => fs.readFileSync(join(root, file), "utf8");
const files = {
  Windows: "Demarrer-Windows.cmd",
  Mac: "Demarrer-Mac.command",
  Linux: "Demarrer-Linux.sh",
};
const windows = process.platform === "win32";

// Windows hides the end of a file name, so the system has to be in the name.
test("each system has one start file, named after it", () => {
  assert.deepEqual(
    fs
      .readdirSync(root)
      .filter((name) => /^Demarrer.*\.(cmd|command|sh)$/.test(name))
      .sort(),
    Object.values(files).sort(),
  );
  assert.doesNotMatch(read(files.Windows).replaceAll("\r\n", ""), /\n/);
  for (const file of [files.Mac, files.Linux]) {
    assert.match(read(file), /^#!\/bin\/bash\n/);
    if (!windows) assert.ok(fs.statSync(join(root, file)).mode & 0o100, file);
  }
});

test("the guides name start files that exist, in both languages", () => {
  for (const file of [
    "README.md",
    "docs/mac.md",
    "docs/linux.md",
    "docs/gemini-ou-local.md",
    "Demarrer-Windows-aide-help.txt",
    "scripts/mac-app.js",
    ".github/workflows/tests.yml",
    ...Object.values(files),
  ])
    for (const [name] of read(file).matchAll(/\bDemarrer[\w.-]*\.\w+/g))
      assert.ok(fs.existsSync(join(root, name)), file + " names " + name);
  const halves = read("README.md").split(/^## English$/m);
  assert.equal(halves.length, 2);
  for (const half of halves)
    for (const file of Object.values(files)) assert.ok(half.includes(file));
});

// Runs a start file in a folder with a space and an accent, called from another
// folder, with stand-ins for the programs that it needs.
function start(t, file, { programs = [], installed, env = {} }) {
  const at = fs.mkdtempSync(join(tmpdir(), "parlecran-start-"));
  t.after(() => fs.rmSync(at, { recursive: true, force: true }));
  const [bin, folder] = [join(at, "bin"), join(at, "Mes Téléchargements")];
  fs.mkdirSync(bin);
  fs.mkdirSync(join(folder, "node_modules"), { recursive: true });
  if (installed)
    fs.writeFileSync(join(folder, "node_modules/.package-lock.json"), "{}");
  fs.copyFileSync(join(root, file), join(folder, file));
  const dirname = ["/usr/bin/dirname", "/bin/dirname"].find(fs.existsSync);
  fs.symlinkSync(dirname, join(bin, "dirname"));
  for (const name of programs)
    fs.writeFileSync(
      join(bin, name),
      `#!/bin/bash\n[ "$1" = -e ] && exit "\${OLD:-0}"\necho "RUN ${name} $* in $PWD"\n[ -z "$FAILS" ] || [ "$FAILS" != "${name}" ]\n`,
      { mode: 0o755 },
    );
  const { status, stdout, stderr } = spawnSync(
    "/bin/bash",
    [join(folder, file)],
    { cwd: at, env: { PATH: bin, ...env }, input: "\n", encoding: "utf8" },
  );
  assert.equal(stderr, "");
  const ran = [...stdout.matchAll(/^RUN (.*) in (.*)$/gm)];
  for (const [, , where] of ran)
    assert.equal(fs.realpathSync(where), fs.realpathSync(folder));
  return { status, text: stdout, ran: ran.map(([, what]) => what) };
}
for (const file of [files.Mac, files.Linux])
  test(
    file + " says what is missing, then opens the app",
    {
      skip: windows,
    },
    (t) => {
      const none = start(t, file, {});
      assert.equal(none.status, 1);
      assert.match(none.text, /Node\.js est introuvable/);
      assert.match(none.text, /Node\.js is missing/);

      const all = ["node", "npm", "xdotool"];
      const old = start(t, file, { programs: all, env: { OLD: "1" } });
      assert.equal(old.status, 1);
      assert.match(old.text, /22\.13 ou plus/);
      assert.deepEqual(old.ran, []);

      const first = start(t, file, { programs: all });
      assert.equal(first.status, 0);
      assert.deepEqual(first.ran, [
        "npm ci --ignore-scripts",
        "node scripts/launch.js",
      ]);
      const next = start(t, file, { programs: all, installed: true });
      assert.equal(next.status, 0);
      assert.deepEqual(next.ran, ["node scripts/launch.js"]);

      const failed = start(t, file, { programs: all, env: { FAILS: "npm" } });
      assert.equal(failed.status, 1);
      assert.match(failed.text, /L'installation a echoue/);
      assert.deepEqual(failed.ran, ["npm ci --ignore-scripts"]);
    },
  );

test(
  "the Linux file explains npm and xdotool, and opens without xdotool",
  {
    skip: windows,
  },
  (t) => {
    const npm = start(t, files.Linux, { programs: ["node", "xdotool"] });
    assert.equal(npm.status, 1);
    assert.match(npm.text, /npm est introuvable/);
    assert.match(npm.text, /npm is missing/);

    const programs = ["node", "npm"];
    const x11 = start(t, files.Linux, { programs, installed: true });
    assert.equal(x11.status, 0);
    assert.match(x11.text, /sudo apt install xdotool/);
    assert.deepEqual(x11.ran, ["node scripts/launch.js"]);
    const wayland = start(t, files.Linux, {
      programs,
      installed: true,
      env: { XDG_SESSION_TYPE: "wayland" },
    });
    assert.equal(wayland.status, 0);
    assert.doesNotMatch(wayland.text, /xdotool/);
    assert.match(wayland.text, /docs\/linux\.md/);
  },
);
