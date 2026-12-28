// A start can go wrong without a word: the app runs, no window shows, and every
// later click on the icon only wakes up the one that nobody can see. So the app
// writes down when somebody can see it, and the next start checks that.
const fs = require("node:fs");
const path = require("node:path");
const { execFile } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");

class Awake {
  constructor(folder, { now = Date.now, pid = process.pid, version } = {}) {
    Object.assign(this, { folder, now, pid, version });
    this.file = path.join(folder, "awake.json");
  }
  read() {
    try {
      const { pid, at, tries, failed, took, began, version } = JSON.parse(
        fs.readFileSync(this.file, "utf8"),
      );
      return {
        pid: Number.isSafeInteger(pid) && pid > 0 ? pid : null,
        at: Number.isFinite(at) ? at : 0,
        tries: Number.isSafeInteger(tries) ? tries : 0,
        ...(failed === true && { failed }),
        ...(Number.isFinite(began) && { began }),
        ...(/^[\w.+-]{1,40}$/.test(version ?? "") && { version }),
        ...(Array.isArray(took) &&
          took.length < 9 &&
          took.every(Number.isSafeInteger) && { took }),
      };
    } catch {
      return { pid: null, at: 0, tries: 0 };
    }
  }
  write(state) {
    try {
      fs.mkdirSync(this.folder, { recursive: true });
      fs.writeFileSync(this.file, JSON.stringify(state), { mode: 0o600 });
    } catch {
      // Without the file, a start works as it always did.
    }
  }
  // Whether another one is still on its way. Electron ends an app that doesn't
  // react for 20 seconds as soon as a second one asks for its place, and a slow
  // start looks just like that. So this has to be known before asking.
  onTheWay({ slow = 180000, alive = runs } = {}) {
    const { pid, at, failed, began = 0 } = this.read();
    if (!pid || pid === this.pid || at || failed) return false;
    return this.now() < began + slow && alive(pid);
  }
  // Whether another version is still open. A new one would only wake up that one,
  // and people would go on using the old app without knowing. Until 0.1.15, none
  // of them wrote down its version.
  outdated({ alive = runs } = {}) {
    const { pid, version } = this.read();
    if (!pid || pid === this.pid || version === this.version) return false;
    return alive(pid);
  }
  // How many starts in a row nobody could see before this one.
  starting() {
    const tries = this.read().tries;
    this.write({
      pid: this.pid,
      at: 0,
      tries: tries + 1,
      began: this.now(),
      version: this.version,
    });
    return tries;
  }
  // `took` says how long each part of the start lasted, in milliseconds.
  seen(took) {
    const before = this.read();
    const times = took ?? (before.pid === this.pid ? before.took : undefined);
    this.write({
      pid: this.pid,
      at: this.now(),
      tries: 0,
      took: times,
      version: this.version,
    });
  }
  // It shows why it can't start, so nobody has to wait for more.
  failed() {
    this.write({ ...this.read(), pid: this.pid, at: 0, failed: true });
  }
  // Whether the app that is already open shows itself after this moment. Some
  // computers need minutes for a start. Ending that one would only make them wait
  // from the beginning again, so one that is still starting gets more time.
  async answers(since, { patience = 12000, slow = 180000, wait = delay } = {}) {
    for (const from = this.now(); ;) {
      const { at, failed, began = 0 } = this.read();
      if (at >= since) return true;
      const until = Math.max(from + patience, at ? 0 : began + slow);
      if (failed || this.now() >= until) return false;
      await wait(200);
    }
  }
  // Ends the one that doesn't answer or is another version. Its number could
  // belong to another program by now, so that has to be this very program, or the
  // same in another folder of this app.
  async end({ program = process.execPath, look = programOf, kill } = {}) {
    const { pid } = this.read();
    if (!pid || pid === this.pid) return false;
    const found = await look(pid);
    if (!found || path.basename(found) !== path.basename(program)) return false;
    if (path.isAbsolute(found) && !samePath(found, program) && !copy(found))
      return false;
    try {
      (kill ?? process.kill)(pid, "SIGKILL");
      return true;
    } catch {
      return false;
    }
  }
}
const samePath = (a, b) =>
  process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b;
// Electron is in node_modules/electron/dist of the folder that people start.
function copy(program) {
  try {
    const file = path.join(path.dirname(program), "../../../package.json");
    return JSON.parse(fs.readFileSync(file, "utf8")).name === "parlecran";
  } catch {
    return false;
  }
}
function runs(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
}
function programOf(pid, platform = process.platform) {
  const [file, args] =
    platform === "win32"
      ? [
          "powershell.exe",
          [
            "-NoProfile",
            "-NonInteractive",
            "-Command",
            `(Get-Process -Id ${Number(pid)}).Path`,
          ],
        ]
      : platform === "linux"
        ? ["readlink", ["/proc/" + Number(pid) + "/exe"]]
        : ["ps", ["-o", "comm=", "-p", String(Number(pid))]];
  return new Promise((resolve) => {
    execFile(file, args, { windowsHide: true, timeout: 20000 }, (error, out) =>
      resolve(error ? "" : String(out).trim()),
    );
  });
}
// While a slow computer starts, a page can get lost: it neither loads nor fails,
// and no window ever shows. So load it again, with more time every time.
function loadSurely(
  win,
  load,
  { patience = [10000, 20000, 40000, 80000], lost, crashed } = {},
) {
  const page = win.webContents;
  let timer;
  let loaded = false;
  let tries = 0;
  let crashes = 0;
  const start = () => Promise.resolve(load()).catch(() => {});
  const attempt = () => {
    clearTimeout(timer);
    if (loaded || win.isDestroyed()) return;
    if (tries >= patience.length) return lost?.();
    timer = setTimeout(attempt, patience[tries++]);
    timer.unref?.();
    start();
  };
  page.on("did-finish-load", () => {
    loaded = true;
    clearTimeout(timer);
  });
  page.on("render-process-gone", (_, details) => {
    if (win.isDestroyed() || details?.reason === "clean-exit") return;
    if (!loaded) return attempt();
    // One that keeps crashing isn't helped by loading it for ever.
    if (++crashes > 3) return;
    crashed?.();
    start();
  });
  attempt();
}
module.exports = { Awake, loadSurely };
