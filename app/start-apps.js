const childProcess = require("node:child_process");
const fs = require("node:fs");
const { win32: path, posix } = require("node:path");

// Every app in the Start menu of Windows, or in the Applications folders of a
// Mac, can open by name. The list stays on
// this computer: an AI proposes a name and only hears whether it was found.
// An app launches by its ID from this list, never by the words of a request.
const list =
  "[Console]::OutputEncoding = [Text.Encoding]::UTF8; Get-StartApps | Select-Object Name, AppID | ConvertTo-Json -Compress";
// What is typed in these runs as a command or changes the system.
const risky =
  /powershell|iterm|\bwarp\b|script editor|éditeur de script|automator|keychain|trousseau|\bcmd\b|command prompt|invite de commandes|terminal|console|\bbash\b|\bwsl\b|ubuntu|debian|regist(?:ry|re)|regedit|\bexécuter\b|^run$|uninstall|désinstall/iu;
// For people who use these in their browser.
const sites = {
  chatgpt: ["ChatGPT", "https://chatgpt.com/"],
  claude: ["Claude", "https://claude.ai/"],
  perplexity: ["Perplexity", "https://www.perplexity.ai/"],
  gemini: ["Gemini", "https://gemini.google.com/"],
  gmail: ["Gmail", "https://mail.google.com/"],
  googledrive: ["Google Drive", "https://drive.google.com/"],
  youtube: ["YouTube", "https://www.youtube.com/"],
};
const aliases = {
  gpt: "chatgpt",
  claudeai: "claude",
  perplexityai: "perplexity",
};
// What speech recognition writes for “Claude”. An app with that very name
// still comes first.
const heard = {
  cloud: "claude",
  claud: "claude",
  clod: "claude",
  clode: "claude",
  claudes: "claude",
  clawd: "claude",
  klaud: "claude",
};
// A developer tool with a longer name isn't the app that was asked for.
const tool = /\b(?:code|cli|url handler|uninstaller|setup)\b/iu;
const words = (text) =>
  text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .match(/[\p{L}\p{N}+#]+/gu) ?? [];
const joined = (text) => words(text).join("");

class StartApps {
  constructor({
    platform = process.platform,
    env = process.env,
    execFile = childProcess.execFile,
    spawn = childProcess.spawn,
    now = Date.now,
    readdir = fs.readdirSync,
  } = {}) {
    Object.assign(this, { platform, env, execFile, spawn, now, readdir });
    this.apps = [];
    this.asked = null;
  }
  system(...parts) {
    return path.join(this.env.SystemRoot || "C:\\Windows", ...parts);
  }
  load() {
    if (!["win32", "darwin"].includes(this.platform)) return Promise.resolve();
    this.asked = this.now();
    if (this.platform === "darwin") {
      this.apps = this.macApps();
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      this.execFile(
        this.system("System32/WindowsPowerShell/v1.0/powershell.exe"),
        ["-NoProfile", "-NonInteractive", "-Command", list],
        { windowsHide: true, timeout: 20000, maxBuffer: 4 * 1024 * 1024 },
        (error, output) => {
          try {
            // Without an answer, the apps that were found before still open.
            if (!error) this.apps = this.read(JSON.parse(output));
          } catch {}
          resolve();
        },
      );
    });
  }
  macApps() {
    const folders = [
      "/Applications",
      "/Applications/Utilities",
      "/System/Applications",
      this.env.HOME && posix.join(this.env.HOME, "Applications"),
    ];
    return folders.filter(Boolean).flatMap((folder) => {
      try {
        return this.readdir(folder)
          .filter((file) => /^[^.].*\.app$/.test(file))
          .map((file) => ({
            name: file.slice(0, -4),
            id: posix.join(folder, file),
          }))
          .filter(({ name }) => !risky.test(name));
      } catch {
        return [];
      }
    });
  }
  read(found) {
    return [found].flat().flatMap((app) => {
      const { Name: name, AppID: id } = app ?? {};
      if (typeof name !== "string" || typeof id !== "string") return [];
      // Help pages and web links are in the Start menu too.
      if (!name.trim() || !id || /["\p{Cc}]|:\/\//u.test(id)) return [];
      if (risky.test(name) || /\\(?:cmd|powershell|pwsh|wt)\.exe$/i.test(id))
        return [];
      return [{ name: name.trim(), id }];
    });
  }
  // `exact` is for words that act at once, without an AI that sees the screen.
  find(text, { exact = false } = {}) {
    if (this.asked === null || typeof text !== "string") return null;
    let key = joined(text);
    if (!key || key.length > 80) return null;
    key = Object.hasOwn(aliases, key) ? aliases[key] : key;
    const named = (key) => this.apps.find(({ name }) => joined(name) === key);
    let same = named(key);
    if (!same && Object.hasOwn(heard, key)) same = named((key = heard[key]));
    if (same) return same;
    // “Perplexity” can be “Perplexity – Ask Anything”, if only one app fits.
    const said = Object.values(heard).includes(key) ? [key] : words(text);
    const longer = new Set();
    let match;
    if (!exact && key.length >= 3)
      for (const app of this.apps)
        if (
          said.every((word, i) => words(app.name)[i] === word) &&
          (!tool.test(app.name) || tool.test(text))
        ) {
          longer.add(joined(app.name));
          match ??= app;
        }
    if (longer.size === 1) return match;
    if (Object.hasOwn(sites, key))
      return { name: sites[key][0], url: sites[key][1] };
    // Maybe it was installed a moment ago. The next request can find it.
    if (this.now() - this.asked > 30000) this.load();
    return null;
  }
  async open(app) {
    const child = this.spawn(
      ...(this.platform === "darwin"
        ? ["/usr/bin/open", ["-a", app.id]]
        : [this.system("explorer.exe"), ["shell:AppsFolder\\" + app.id]]),
      { detached: true, stdio: "ignore", shell: false },
    );
    await new Promise((resolve, reject) => {
      child.once("spawn", resolve);
      child.once("error", () =>
        reject(Error("Could not open " + app.name + ".")),
      );
    });
    child.unref();
  }
}
const startApps = new StartApps();
module.exports = { StartApps, startApps };
