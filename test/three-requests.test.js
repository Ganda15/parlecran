const test = require("node:test");
const assert = require("node:assert/strict");
const { talks, mostly, three } = require("./fixtures/talks");

for (const screens of [1, 2, 3])
  test(`three spoken requests in a row work with ${screens} screen${screens > 1 ? "s" : ""}`, (t) =>
    mostly(t, { screens }, 40, 0.94));
test("a window with a video in it can be closed", (t) =>
  mostly(t, { requests: [...three, "Close the window"] }, 40, 0.94));
test("a video can be paused, and the talk goes on after it", (t) => {
  const more = ["Pause the video", "Open YouTube", "Close the window"];
  return mostly(t, { requests: [...three, ...more] }, 40, 0.9);
});
test("“Open YouTube” doesn't bring back the search from before", (t) =>
  mostly(t, { requests: [...three, "Open YouTube"], habit: 1 }, 30, 0.94));
test("nothing lands in another window when the person goes there meanwhile", async (t) => {
  for (const finger of [false, true])
    for (const hand of [0, 1, 2]) {
      const ends = await talks(t, { hand, finger }, 20);
      assert.deepEqual(
        Object.keys(ends).filter((what) => /WRONG/.test(what)),
        [],
      );
    }
});
// Windows can show a page and leave the keyboard to the taskbar.
for (const taskbar of ["seen", "none"])
  for (const screens of [1, 3])
    test(`the work goes on when only the taskbar has the keyboard (${taskbar}, ${screens})`, async (t) => {
      const opt = {
        taskbar,
        screens,
        clicks: 0,
        pops: false,
        restless: true, // A hand on the mouse, and no finger.
      };
      await mostly(t, opt, 10, 0.94);
      await mostly(t, { ...opt, eager: true }, 8, 0.94);
      const more = [
        "Close the window",
        "Open YouTube",
        "Search for relaxing music",
      ];
      await mostly(t, { ...opt, requests: [...three, ...more] }, 6, 0.9);
    });
// The old habit: open the browser, choose its address bar, type the address. The
// window in front can still be a chat then, and Enter would send it there.
for (const screens of [1, 3])
  test(`an AI that types the address of a website never writes in a chat (${screens})`, async (t) => {
    const opt = { chat: true, screens, clicks: 0, pops: false };
    for (const address of ["keys", "then", "each"]) {
      await mostly(t, { ...opt, address }, 8, 0.94);
      // The browser opens, but stays behind the chat.
      const ends = await talks(t, { ...opt, address, behind: true }, 8);
      assert(!Object.keys(ends).some((end) => /WRONG/.test(end)), address);
    }
  });
test("a window that jumps in front isn't blamed on a hand resting on the mouse", async (t) => {
  const opt = { pops: true, clicks: 0, restless: true };
  // These talks stopped when Windows didn't tell a finger from the mouse.
  for (const from of [28, 39, 95, 111, 115, 147, 157, 236, 239])
    assert.deepEqual(await talks(t, { ...opt, from }, 1), { ok: [from] });
});
