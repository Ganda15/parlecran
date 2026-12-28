const fs = require("node:fs/promises");
const path = require("node:path");

// The log can only hold these words, times and shares. Anything else, such as
// what somebody said or what's on the screen, has no way in.
const events = ["screen", "action", "end", "task"];
const words = {
  // Why a spoken task went on or stopped.
  why: [
    "noise",
    "resumed",
    "checked",
    "late",
    "silent",
    "moved",
    "again",
    "target",
    "renewed",
    "blind",
    "misheard",
    "earlier",
    "window",
  ],
  // Why the app didn’t look again before it paused.
  held: [
    "sent",
    "unseen",
    "often",
    "asked",
    "input",
    "click",
    "key",
    "unsure",
    "window",
    "box",
    "moving",
    "other",
  ],
  kind: ["began", "settled", "small", "moving"],
  route: ["command", "voice"],
  result: [
    "done",
    "reply",
    "paused",
    "missed",
    "notice",
    "note",
    "stopped",
    "cut",
  ],
};
function clean(event, fields = {}) {
  if (!events.includes(event)) return null;
  const line = { event };
  for (const [name, allowed] of Object.entries(words))
    if (allowed.includes(fields[name])) line[name] = fields[name];
  // The place in this app's own code, never a path or a word of anybody.
  if (/^[a-z-]{1,30} \d{1,5}$/.test(fields.where ?? ""))
    line.where = fields.where;
  if (Number.isFinite(fields.ms)) line.ms = Math.round(fields.ms);
  if (Number.isFinite(fields.changed))
    line.changed = Math.round(fields.changed * 1000) / 1000;
  return line;
}

// “guard 842” for an error that started in guard.js, line 842.
function placeOf(error) {
  for (const line of String(error?.stack ?? "")
    .split("\n")
    .slice(1)) {
    if (/\bat (?:stale|redrawn) /.test(line)) continue;
    const [, file, at] = line.match(/([a-z-]+)\.js:(\d+):\d+\)?$/) ?? [];
    if (file) return file + " " + at;
  }
  return "";
}

class TimingLog {
  constructor({ folder, limit = 1024 * 1024, now = Date.now }) {
    Object.assign(this, { folder, limit, now });
    this.file = path.join(folder, "temps.jsonl");
    this.writing = Promise.resolve();
  }
  note(event, fields) {
    const line = clean(event, fields);
    if (!line) return;
    const at = new Date(this.now()).toISOString();
    const text = JSON.stringify({ at, ...line }) + "\n";
    // Measuring must never get in the way of the request it measures.
    this.writing = this.writing.then(() => this.write(text)).catch(() => {});
  }
  async write(text) {
    await fs.mkdir(this.folder, { recursive: true });
    const { size } = await fs.stat(this.file).catch(() => ({ size: 0 }));
    if (size && size + text.length > this.limit)
      await fs.rename(this.file, this.file + ".1");
    await fs.appendFile(this.file, text, { mode: 0o600 });
  }
  flushed() {
    return this.writing;
  }
}

// From the moment a request is understood as one, to its first action and end.
class RequestTimer {
  constructor(note, now = () => performance.now()) {
    Object.assign(this, { note, now });
  }
  start(route) {
    this.end("cut");
    this.current = { route, at: this.now() };
  }
  since() {
    const { route, at } = this.current;
    return { route, ms: this.now() - at };
  }
  action() {
    if (!this.current || this.current.acted) return;
    this.current.acted = true;
    this.note("action", this.since());
  }
  end(result) {
    if (!this.current) return;
    this.note("end", { ...this.since(), result });
    this.current = null;
  }
}

function summary(text) {
  const groups = new Map();
  for (const line of text.split("\n")) {
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue; // Cut off while it was written.
    }
    if (!Number.isFinite(entry?.ms)) continue;
    const { event, route, kind, result, ms } = entry;
    const name = [event, route, kind, result].filter(Boolean).join(" ");
    groups.set(name, [...(groups.get(name) ?? []), ms]);
  }
  return [...groups]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([name, times]) => {
      times.sort((a, b) => a - b);
      return {
        name,
        count: times.length,
        median: times[Math.floor((times.length - 1) / 2)],
        worst: times.at(-1),
      };
    });
}
module.exports = { placeOf, TimingLog, RequestTimer, summary };
