// macOS gives the microphone, the screen and the keyboard to an app, never to a
// script. Started straight from Terminal, Parlecran would ask in Terminal's
// name, and every other command there could then use those permissions too. So
// this makes a small app with its own name from the engine that npm downloaded.
//
// The program itself goes next to the settings, because macOS guards Downloads,
// Desktop and Documents. The app only opens it. That way an update leaves the
// app and its signature alone, and macOS keeps what was allowed.
const { execFileSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const { join, dirname } = require("node:path");

const id = "app.parlecran.desktop.source";
const names = {
  CFBundleDisplayName: "Parlecran",
  CFBundleName: "Parlecran",
  CFBundleIdentifier: id,
  CFBundleIconFile: "parlecran.icns",
  NSMicrophoneUsageDescription:
    "Parlecran vous écoute quand le micro est ouvert. Parlecran listens while the microphone is on.",
};
const opener = `// Made by scripts/mac-app.js. Opens the program that is next to the settings.
const { app, dialog } = require("electron");
const { existsSync } = require("node:fs");
const { join } = require("node:path");
const program = join(app.getPath("appData"), "Parlecran", "program");
if (existsSync(join(program, "package.json"))) {
  app.setVersion(require(join(program, "package.json")).version);
  app.setAppPath(program);
  require(join(program, "app", "main.js"));
} else {
  dialog.showErrorBox(
    "Parlecran",
    "Ouvrez Demarrer-Mac.command encore une fois.\\nOpen Demarrer-Mac.command once more.",
  );
  app.exit(1);
}
`;

function identity(plist) {
  for (const [key, text] of Object.entries(names)) {
    const line = new RegExp(`(<key>${key}</key>\\s*<string>)[^<]*(</string>)`);
    if (!line.test(plist)) throw Error("Electron has no " + key + " any more.");
    plist = plist.replace(line, (_, before, after) => before + text + after);
  }
  return plist;
}
// The components that the app uses and that are here. The rest builds or tests.
function needed(root) {
  const lock = JSON.parse(
    fs.readFileSync(join(root, "package-lock.json"), "utf8"),
  );
  return Object.keys(lock.packages).filter(
    (folder) =>
      folder && !lock.packages[folder].dev && fs.existsSync(join(root, folder)),
  );
}
const remove = (file) => fs.rmSync(file, { recursive: true, force: true });
// Puts a finished folder in its place, so nobody ever finds half of one.
function swap(from, to) {
  fs.mkdirSync(dirname(to), { recursive: true });
  remove(to + ".old");
  if (fs.existsSync(to)) fs.renameSync(to, to + ".old");
  fs.renameSync(from, to);
  remove(to + ".old");
}

class MacApp {
  constructor({
    root,
    engine,
    version,
    home = process.env.HOME,
    run = (program, args) =>
      execFileSync(program, args, { stdio: ["ignore", "ignore", "pipe"] }),
  }) {
    const settings = join(home, "Library/Application Support/Parlecran");
    Object.assign(this, { root, engine, version, run });
    this.program = join(settings, "program");
    this.bundle = join(home, "Applications/Parlecran.app");
    this.executable = join(this.bundle, "Contents/MacOS/Electron");
    this.file = join(settings, "mac-app.json");
  }
  read() {
    try {
      return JSON.parse(fs.readFileSync(this.file, "utf8")) ?? {};
    } catch {
      return {};
    }
  }
  write(change) {
    fs.writeFileSync(this.file, JSON.stringify({ ...this.read(), ...change }));
  }
  source() {
    const hash = createHash("sha256");
    const add = (file) => {
      const full = join(this.root, file);
      if (fs.statSync(full).isDirectory())
        return fs
          .readdirSync(full)
          .sort()
          .forEach((name) => add(join(file, name)));
      hash.update(file + "\0").update(fs.readFileSync(full));
    };
    ["package.json", "package-lock.json", "app", "assets"].forEach(add);
    return hash.digest("hex");
  }
  recipe() {
    const icon = fs.readFileSync(join(this.root, "assets/icon.icns"));
    return createHash("sha256")
      .update(JSON.stringify([this.version, process.arch, names, opener]))
      .update(icon)
      .digest("hex");
  }
  // Says what is new. `end` closes the app that is open before its files change.
  async install({ end = async () => {} } = {}) {
    fs.mkdirSync(dirname(this.file), { recursive: true });
    const before = this.read();
    const source = this.source();
    const recipe = this.recipe();
    const program = before.source !== source || !fs.existsSync(this.program);
    const bundle = before.recipe !== recipe || !fs.existsSync(this.executable);
    if (program || bundle) await end();
    if (program) {
      this.copyProgram();
      this.write({ source });
    }
    if (bundle) {
      this.makeBundle();
      // macOS knows this app by its signature. The old entries would still show
      // as switched on, but they no longer count.
      if (before.recipe) this.forget();
      this.write({ recipe });
    }
    return { program, bundle };
  }
  copyProgram() {
    const fresh = this.program + ".new";
    remove(fresh);
    for (const file of ["package.json", "app", "assets", ...needed(this.root)])
      fs.cpSync(join(this.root, file), join(fresh, file), { recursive: true });
    swap(fresh, this.program);
  }
  makeBundle() {
    const fresh = join(dirname(this.file), "Parlecran.app");
    remove(fresh);
    try {
      this.run("/usr/bin/ditto", [this.engine, fresh]);
      const inside = (...file) => join(fresh, "Contents", ...file);
      const plist = inside("Info.plist");
      fs.writeFileSync(plist, identity(fs.readFileSync(plist, "utf8")));
      fs.mkdirSync(inside("Resources/app"), { recursive: true });
      // Written, not copied: a copy would keep the mark of a download.
      fs.writeFileSync(
        inside("Resources/parlecran.icns"),
        fs.readFileSync(join(this.root, "assets/icon.icns")),
      );
      fs.writeFileSync(
        inside("Resources/app/package.json"),
        JSON.stringify({
          name: "parlecran",
          productName: "Parlecran",
          main: "index.js",
        }),
      );
      fs.writeFileSync(inside("Resources/app/index.js"), opener);
      this.run("/usr/bin/xattr", ["-cr", fresh]);
      this.sign(fresh);
      swap(fresh, this.bundle);
    } catch (error) {
      remove(fresh);
      throw error;
    }
  }
  // Without a valid signature, macOS may never ask for the microphone.
  sign(app) {
    try {
      this.run("/usr/bin/codesign", ["--force", "--deep", "--sign", "-", app]);
      this.run("/usr/bin/codesign", ["--verify", "--deep", "--strict", app]);
    } catch (error) {
      const why = String(error.stderr || error.message).trim();
      throw Error(
        why +
          "\nTapez ceci dans Terminal, acceptez, puis recommencez." +
          "\nType this in Terminal, accept, then start again:" +
          "\n  xcode-select --install",
      );
    }
  }
  forget() {
    for (const list of ["Accessibility", "ScreenCapture", "Microphone"])
      try {
        this.run("/usr/bin/tccutil", ["reset", list, id]);
      } catch {
        // Nothing was allowed there yet.
      }
  }
}
module.exports = { MacApp, identity, needed };
