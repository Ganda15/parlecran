const test = require("node:test");
const assert = require("node:assert/strict");
const { play, talks, mostly, three } = require("./fixtures/talks");

// “Open Perplexity, write CAC 40 and send it”. Windows can show an app without
// giving it the keyboard, and then nobody or something unseen has it.
const ways = ["", "nobody", "hidden", "desktop", "taskbar", "half"];
for (const keeps of ways)
  for (const screens of [1, 2, 3])
    if (screens > 1 || keeps !== "half")
      test(`a question for an app that just opened arrives there (${keeps || "app"}, ${screens})`, async (t) => {
        const opt = { app: true, keeps, screens, clicks: 0, pops: false };
        for (const requests of [
          ["Open Perplexity", "Write CAC 40 and send it"],
          ["Open Perplexity, write CAC 40 and send it"],
        ])
          for (const eager of [false, true])
            for (const more of [{}, { restless: true }, { cold: true }])
              await mostly(t, { ...opt, requests, eager, ...more }, 2, 1);
      });
for (const keeps of ways.slice(1, 4))
  test(`three requests for a website work too (${keeps})`, async (t) => {
    const opt = { keeps, screens: 3, clicks: 0, pops: false };
    await mostly(t, { ...opt, restless: true }, 6, 0.94);
    await mostly(t, { ...opt, eager: true }, 4, 0.94);
  });
// The person was in a chat when they asked. The app can come late, or stay
// behind the chat, or be another one that has no window at all.
test("a question for an app never lands in the chat from before", async (t) => {
  const requests = ["Open Perplexity, write CAC 40 and send it"];
  const opt = { app: true, chat: true, requests, clicks: 0, pops: false };
  for (const screens of [1, 3])
    for (const eager of [false, true]) {
      for (const keeps of ways)
        if (screens > 1 || keeps !== "half")
          await mostly(t, { ...opt, screens, eager, keeps }, 2, 1);
      const ends = await talks(t, { ...opt, screens, eager, behind: true }, 4);
      assert(!Object.keys(ends).some((end) => /WRONG/.test(end)));
    }
});
test("it still stops for the person when no window has the keyboard", async (t) => {
  const requests = ["Open Perplexity, write CAC 40 and send it"];
  for (const keeps of ways.slice(1, 4))
    for (const finger of [false, true]) {
      const opt = { app: true, keeps, requests, screens: 3, pops: false };
      const ends = Object.keys(
        await talks(t, { ...opt, hand: 0, finger, clicks: 0 }, 6),
      );
      assert(!ends.some((what) => /WRONG/.test(what)));
      // It can click an icon on the desktop, but nobody gave it this window.
      if (!finger && keeps !== "desktop")
        assert.deepEqual(ends, ["obeyed: nothing sent after the click"]);
    }
});
// Windows shows it on another screen and gives nobody the keyboard. The next
// picture is of that screen, so the AI doesn't have to look for it.
test("the picture follows an app that opens on another screen without the keyboard", async (t) => {
  const opt = { app: true, screens: 3, clicks: 0, pops: false };
  const requests = ["Open Perplexity, write CAC 40 and send it"];
  for (const keeps of ways.slice(1, 5))
    for (let n = 0; n < 5; n++) {
      const { what, log } = await play(t, n, { ...opt, requests, keeps });
      assert.equal(what, "ok");
      const looks = log.filter((line) => /\["screen/.test(line));
      assert(looks.length <= 1, keeps + " " + n + "\n" + looks.join("\n"));
    }
});
// While the app still writes its first answer, they ask for more and click Allow.
const more = ["Open Perplexity, write CAC 40 and send it"];
more.push("Now write its competitors and send it");
const asks = { app: true, requests: more, clicks: 0, pops: false };
Object.assign(asks, { mode: "matters", sends: true, grows: 20000, soon: 900 });
Object.assign(asks, { mouse: true });
test("a second question is sent while the first answer still grows", async (t) => {
  for (const unnamed of [false, true])
    for (const screens of [1, 3])
      for (const mode of ["matters", "never"])
        await mostly(t, { ...asks, unnamed, screens, mode }, 6, 1);
});
// Allow is only for what they saw, in the window where they saw it.
test("nothing is sent if the person does something else while the question is open", async (t) => {
  const does = {
    "clicks another window": ({ desk, goes }) => {
      desk.clicks++;
      goes("mail");
    },
    "clicks something in the app": ({ desk }) => desk.clicks++,
    "presses a key": ({ desk }) => desk.strokes++,
    "touches something in the app": ({ desk }) => (desk.finger = true),
  };
  for (const [what, act] of Object.entries(does))
    for (const unnamed of [false, true])
      for (let n = 0; n < 4; n++) {
        let sent = null;
        const onAllow = (all) => {
          // The first answer grows from then on.
          if (all.desk.questions !== 2) return;
          sent = all.desk.sent.length;
          act(all);
          all.uses();
        };
        const opt = { ...asks, unnamed, screens: 1, grows: 9e4, onAllow };
        const { what: end, desk, log } = await play(t, n, opt);
        assert.notEqual(sent, null, log.join("\n"));
        const later = desk.sent.slice(sent).map(([, key]) => key);
        assert(!/WRONG/.test(end), end);
        // Where the app names the box, a finger in that same box changes nothing.
        if (unnamed || !/touches/.test(what))
          assert(!later.includes("enter"), what + "\n" + log.join("\n"));
      }
});
