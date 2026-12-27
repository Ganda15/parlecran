const { test } = require("node:test");
const assert = require("node:assert/strict");
const { ScreenWatch, grid } = require("../app/screen-watch");

const size = grid.width * grid.height;
const blank = (value = 200) => new Uint8Array(size).fill(value);
function paint(gray, { x, y, w, h }, value) {
  const copy = gray.slice();
  for (let j = y; j < y + h; j++)
    for (let i = x; i < x + w; i++) copy[j * grid.width + i] = value;
  return copy;
}
// Show one picture for a while, and collect what the watcher says.
function player(options) {
  const watch = new ScreenWatch(options);
  let now = 0;
  const said = [];
  return {
    watch,
    said,
    show(gray, ms = 100) {
      for (const end = now + ms; now < end; now += 100) {
        const event = watch.look(gray, now);
        if (event) said.push({ at: now, ...event });
      }
      return said;
    },
    get now() {
      return now;
    },
  };
}
const kinds = (said) => said.map((e) => e.kind);
const page = { x: 20, y: 20, w: 200, h: 100 };
const caret = { x: 50, y: 50, w: 1, h: 3 };

test("a still screen says nothing", () => {
  assert.deepEqual(player().show(blank(), 5000), []);
});

test("a new page is seen on the first look, then once more when it stops", () => {
  const p = player();
  p.show(blank(), 1000);
  p.show(paint(blank(), page, 20), 2000);
  assert.deepEqual(kinds(p.said), ["began", "settled"]);
  assert.equal(p.said[0].at, 1000);
  assert.equal(p.said[1].at, 1200);
  assert.equal(p.said[1].ms, 200);
  assert.ok(Math.abs(p.said[1].changed - 20000 / size) < 0.001);
});

test("a menu that opens in steps is reported once, when it's done", () => {
  const p = player();
  p.show(blank(), 500);
  for (let h = 20; h <= 100; h += 20)
    p.show(paint(blank(), { ...page, h }, 20));
  p.show(paint(blank(), page, 20), 1000);
  assert.deepEqual(kinds(p.said), ["began", "settled"]);
});

test("a blinking text cursor is never a change", () => {
  const p = player();
  p.show(blank(), 500);
  for (let i = 0; i < 10; i++) {
    p.show(paint(blank(), caret, 0), 500);
    p.show(blank(), 500);
  }
  assert.deepEqual(p.said, []);
});

test("a tiny tick that stays is reported, also next to a blinking cursor", () => {
  const p = player();
  p.show(blank(), 500);
  const ticked = paint(blank(), { x: 200, y: 90, w: 2, h: 2 }, 0);
  for (let i = 0; i < 3; i++) {
    p.show(paint(ticked, caret, 0), 500);
    p.show(ticked, 500);
  }
  assert.deepEqual(kinds(p.said), ["small"]);
  assert.ok(p.said[0].at <= 1300);
});

test("a playing video is reported at most once a second and never waits forever", () => {
  const p = player();
  p.show(blank(), 500);
  for (let i = 0; i < 50; i++) p.show(paint(blank(), page, i % 2 ? 20 : 120));
  const moving = p.said.filter((e) => e.kind === "moving");
  assert.ok(moving.length >= 4 && moving.length <= 5, String(moving.length));
});

test("a page that comes back before it settles says it ended", () => {
  const p = player();
  p.show(blank(), 500);
  p.show(paint(blank(), page, 20), 100);
  p.show(blank(), 1000);
  assert.deepEqual(kinds(p.said), ["began", "settled"]);
  assert.equal(p.said[1].changed, 0);
});

test("the assistant's own bar is ignored, also while it moves away", () => {
  const p = player();
  const bar = { x: 100, y: 150, w: 60, h: 20 };
  const mask = [100 / 320, 150 / 180, 60 / 320, 20 / 180];
  p.watch.cover(mask, 0);
  p.show(blank(), 500);
  for (let i = 0; i < 20; i++) p.show(paint(blank(), bar, i % 2 ? 0 : 90));
  p.watch.cover(null, p.now);
  p.show(blank(), 2000);
  assert.deepEqual(p.said, []);
  // Something in the same place counts again afterwards.
  p.show(paint(blank(), bar, 0), 500);
  assert.deepEqual(kinds(p.said), ["began", "settled"]);
});

test("a wrong mask or picture is refused without breaking the watcher", () => {
  const p = player();
  p.watch.cover([NaN, 2, "x"], 0);
  assert.equal(p.watch.look(new Uint8Array(3), 0), null);
  p.show(blank(), 500);
  p.show(paint(blank(), page, 20), 500);
  assert.deepEqual(kinds(p.said), ["began", "settled"]);
});
