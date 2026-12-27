// A start can go wrong without a word: the app runs, no window shows, and every
// later click on the icon only wakes up the one that nobody can see. So the app
// writes down when somebody can see it, and the next start checks that.
const fs = require("node:fs");
const path = require("node:path");
const { execFile } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");

class Awake {
  constructor(folder, { now = Date.now, pid = process.pid } = {}) {
    Object.assign(this, { folder, now, pid });
    this.file = path.join(folder, "awake.json");
  }
  read() {
    try {
      const { pid, at, tries, failed } = JSON.parse(
        fs.readFileSync(this.file, "utf8"),
      );
      return {
        pid: Number.isSafeInteger(pid) && pid > 0 ? pid : null,
        at: Number.isFinite(at) ? at : 0,
        tries: Number.isSafeInteger(tries) ? tries : 0,
        ...(failed === true && { failed }),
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
  // How many starts in a row nobody could see before this one.
  starting() {
    const tries = this.read().tries;
    this.write({ pid: this.pid, at: 0, tries: tries + 1 });
    return tries;
  }
  seen() {
    this.write({ pid: this.pid, at: this.now(), tries: 0 });
  }
  // It shows why it can't start, so nobody has to wait for more.
  failed() {
    this.write({ ...this.read(), pid: this.pid, at: 0, failed: true });
  }
  // Whether the app that is already open shows itself after this moment.
  async answers(since, { patience = 12000, wait = delay } = {}) {
    for (const until = this.now() + patience; ;) {
      const { at, failed } = this.read();
      if (at >= since) return true;
      if (failed || this.now() >= until) return false;
      await wait(200);
    }
  }
  // Ends the one that doesn't answer. Its number could belong to another program
  // by now, so that has to be this very program.
  async end({ program = process.execPath, look = programOf, kill } = {}) {
    const { pid } = this.read();
    if (!pid || pid === this.pid) return false;
    const found = await look(pid);
    if (!found || path.basename(found) !== path.basename(program)) return false;
    if (path.isAbsolute(found) && !samePath(found, program)) return false;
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
    execFile(file, args, { windowsHide: true, timeout: 8000 }, (error, out) =>
      resolve(error ? "" : String(out).trim()),
    );
  });
}
module.exports = { Awake };
