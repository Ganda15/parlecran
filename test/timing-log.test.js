const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { TimingLog, RequestTimer, summary } = require("../app/timing-log");

const folder = (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "journal-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};
const lines = (file) =>
  fs.readFileSync(file, "utf8").trim().split("\n").map(JSON.parse);

test("the log keeps times and fixed words, never text or pictures", async (t) => {
  const log = new TimingLog({ folder: folder(t), now: () => 0 });
  log.note("screen", {
    kind: "settled",
    ms: 212.6,
    changed: 0.34567,
    title: "Private mail",
    frame: "data:image/jpeg;base64,AAAA",
  });
  log.note("end", { route: "voice", result: "send 40 € to Anna", ms: 1200 });
  log.note("screen", { kind: "secret words", ms: Infinity });
  log.note("Private mail", { ms: 1 });
  await log.flushed();
  assert.deepEqual(lines(log.file), [
    {
      at: "1970-01-01T00:00:00.000Z",
      event: "screen",
      kind: "settled",
      ms: 213,
      changed: 0.346,
    },
    { at: "1970-01-01T00:00:00.000Z", event: "end", route: "voice", ms: 1200 },
    { at: "1970-01-01T00:00:00.000Z", event: "screen" },
  ]);
});

test("a full log starts over and keeps the one before", async (t) => {
  const log = new TimingLog({ folder: folder(t), limit: 200 });
  for (let i = 0; i < 6; i++) {
    log.note("action", { ms: i });
    await log.flushed();
  }
  assert.ok(fs.statSync(log.file).size <= 200);
  assert.ok(fs.existsSync(log.file + ".1"));
});

test("a log that can't be written never stops the assistant", async (t) => {
  const file = path.join(folder(t), "file");
  fs.writeFileSync(file, "");
  const log = new TimingLog({ folder: file });
  log.note("action", { ms: 1 });
  await log.flushed();
});

test("a request notes its first action once, and its end once", () => {
  let now = 0;
  const said = [];
  const timer = new RequestTimer(
    (...e) => said.push(e),
    () => now,
  );
  timer.action();
  timer.end("done");
  assert.deepEqual(said, []);
  timer.start("command");
  now = 300;
  timer.action();
  now = 500;
  timer.action();
  now = 900;
  timer.end("done");
  timer.end("done");
  assert.deepEqual(said, [
    ["action", { route: "command", ms: 300 }],
    ["end", { route: "command", ms: 900, result: "done" }],
  ]);
});

test("a new request closes the one before as cut off", () => {
  const said = [];
  const timer = new RequestTimer(
    (...e) => said.push(e),
    () => 0,
  );
  timer.start("voice");
  timer.start("voice");
  assert.deepEqual(said, [["end", { route: "voice", ms: 0, result: "cut" }]]);
});

test("the summary gives the middle time and skips damaged lines", () => {
  const text = [
    '{"event":"action","route":"voice","ms":1000}',
    '{"event":"action","route":"voice","ms":3000}',
    '{"event":"action","route":"voice","ms":2000}',
    '{"event":"end","route":"voice","result":"done","ms":9}',
    '{"event":"screen","kind":"settled","ms":200}',
    "{broken",
  ].join("\n");
  assert.deepEqual(summary(text), [
    { name: "action voice", count: 3, median: 2000, worst: 3000 },
    { name: "end voice done", count: 1, median: 9, worst: 9 },
    { name: "screen settled", count: 1, median: 200, worst: 200 },
  ]);
});

test("a pause names its place in the code, never a path", () => {
  const { placeOf } = require("../app/timing-log");
  const at = (stack) => placeOf({ stack });
  const path = "C:\\Users\\Anna\\app\\controls\\guard.js";
  assert.equal(
    at(
      `Error: x\n    at stale (${path}:93:9)\n    at Guard.before (${path}:842:58)`,
    ),
    "guard 842",
  );
  assert.equal(at(`Error: x\n    at async ${path}:12:3`), "guard 12");
  assert.equal(at("Error: x"), "");
  assert.equal(placeOf(null), "");
});
