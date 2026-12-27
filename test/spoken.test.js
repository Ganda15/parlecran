const test = require("node:test");
const assert = require("node:assert/strict");
const {
  Voice,
  answerLanguage,
  ending,
  pickVoice,
  readable,
} = require("../app/spoken");

const voice = (lang, more) => ({ lang, localService: true, ...more });
const online = voice("fr-FR", { localService: false });
function speaker(voices = [voice("en-US"), voice("fr-FR")]) {
  const said = [];
  const timers = new Map();
  const states = [];
  let id = 0;
  const synth = {
    cancels: 0,
    getVoices: () => voices,
    speak: (words) => said.push(words),
    cancel() {
      this.cancels++;
    },
  };
  const aloud = new Voice(
    synth,
    function (text) {
      this.text = text;
    },
    (speaking) => states.push(speaking),
    {
      later: (run, ms) => (timers.set(++id, { run, ms }), id),
      drop: (key) => timers.delete(key),
    },
  );
  const pass = (ms) => {
    for (const [key, timer] of [...timers])
      if (timer.ms <= ms) (timers.delete(key), timer.run());
  };
  return { aloud, said, states, synth, pass };
}

test("only a voice on this computer is used, never one over the internet", () => {
  assert.equal(pickVoice([online], "fr"), undefined);
  const here = voice("fr-FR");
  assert.equal(pickVoice([online, voice("fr-CA"), here], "fr", "fr-fr"), here);
  const { aloud, said } = speaker([online, voice("en-US")]);
  assert.equal(aloud.has("fr"), false);
  assert.equal(aloud.say({ language: "fr", text: "Bonjour" }), false);
  assert.deepEqual(said, []);
  assert.equal(aloud.speaking, false);
});
test("an answer is read in its own language", () => {
  assert.equal(answerLanguage("Le fichier est ouvert.", "auto", "en-US"), "fr");
  assert.equal(answerLanguage("Terminé", "auto", "en-US"), "fr");
  assert.equal(answerLanguage("The file is open.", "fr", "fr-FR"), "en");
  assert.equal(answerLanguage("Die Datei ist offen.", "de", "fr-FR"), "de");
});
test("links, code and marks stay on the screen, and a long answer ends early", () => {
  assert.equal(
    readable("**Voici** [le site](https://example.com) :\n- un\n- deux").text,
    "Voici le site : un. deux",
  );
  assert.equal(
    readable("Regardez https://example.com/a?b=1 ici").text,
    "Regardez ici",
  );
  const long = readable("Une phrase assez courte ici. ".repeat(30));
  assert.ok(long.more && long.text.length <= 320 && long.text.endsWith("."));
});
test("the end of a request says what matters and stays quiet otherwise", () => {
  const say = (kind, text) => ending({ kind, text }, "fr", "fr-FR");
  assert.deepEqual(say("reply", "Il est 10 h."), {
    language: "fr",
    text: "Il est 10 h.",
  });
  assert.equal(say("done", "La page est ouverte").language, "fr");
  for (const text of ["Done", "Done.", "Scroll sent", "Done · descends", ""])
    assert.equal(say("done", text), undefined, text);
  assert.equal(say("missed", ""), undefined);
  assert.equal(say("note", "Type browser commands in the bar."), undefined);
  assert.match(say("notice").text, /Regardez la barre/);
  assert.match(say("paused", "x").text, /pause/);
  assert.equal(ending({ kind: "paused" }, "auto", "en-US").language, "en");
});
test("it reports speaking until the room is quiet, and a new answer replaces it", () => {
  const { aloud, said, states, synth, pass } = speaker();
  assert.ok(aloud.say({ language: "fr", text: "Un" }));
  assert.equal(said[0].lang, "fr-FR");
  assert.equal(aloud.speaking, true);
  aloud.say({ language: "fr", text: "Deux" });
  assert.equal(synth.cancels, 1);
  // The end of the first one can arrive late.
  said[0].onend();
  pass(400);
  assert.equal(aloud.speaking, true);
  said[1].onend();
  assert.equal(aloud.speaking, true);
  pass(400);
  assert.deepEqual(states, [true, false]);
});
test("a stuck or broken engine never keeps the microphone off", () => {
  const stuck = speaker();
  stuck.aloud.say({ language: "fr", text: "Un" });
  stuck.pass(10000);
  stuck.pass(400);
  assert.equal(stuck.aloud.speaking, false);
  const broken = speaker();
  broken.synth.speak = () => {
    throw Error("no device");
  };
  assert.equal(broken.aloud.say({ language: "fr", text: "Un" }), false);
  broken.pass(400);
  assert.equal(broken.aloud.speaking, false);
});
test("somebody who uses French and English hears each in its own voice", () => {
  const expected = {
    fr: [
      "Ouverture de Chrome",
      "C’est fait",
      "Chrome est ouvert",
      "L’onglet Settings est affiché",
      "J’ai cliqué sur Open file",
      "Ouvre Chrome",
      "Montre-moi mes documents",
    ],
    en: [
      "Chrome is open",
      "I opened Chrome",
      "It’s done",
      "I clicked on Fichier",
      "Open Chrome",
      "Show me my documents",
      "The café page is open",
    ],
  };
  for (const [language, texts] of Object.entries(expected))
    for (const text of texts)
      for (const chosen of ["auto", "fr"])
        assert.equal(answerLanguage(text, chosen, "xx"), language, text);
  // Nothing in these words tells, so the language of the request decides.
  assert.equal(answerLanguage("Chrome", "auto", "en"), "en");
  assert.equal(answerLanguage("Chrome", "auto", "fr-FR"), "fr");
  assert.match(ending({ kind: "paused" }, "auto", "en").text, /paused/);
  assert.match(ending({ kind: "paused" }, "fr", "en").text, /paused/);
  assert.match(ending({ kind: "paused" }, "auto", "fr").text, /pause\./);
});
test("each language gets a voice of its own, and a missing one stays silent", () => {
  const { aloud, said } = speaker([voice("fr-FR"), voice("en-GB")]);
  aloud.say({ language: "en", text: "Hello" });
  aloud.say({ language: "fr", text: "Bonjour" });
  assert.deepEqual(
    said.map((words) => words.lang),
    ["en-GB", "fr-FR"],
  );
  const onlyFrench = speaker([voice("fr-FR")]);
  assert.equal(onlyFrench.aloud.say({ language: "en", text: "Hi" }), false);
});
test("the page's scripts never declare the same name twice", () => {
  // They share one scope. A second declaration stops the whole script.
  const { readFileSync } = require("node:fs");
  const { join } = require("node:path");
  const read = (name) => readFileSync(join(__dirname, "../app", name), "utf8");
  const seen = new Map();
  for (const [, name] of read("bar.html").matchAll(/<script src="([^"]+)"/g))
    for (const [, declared] of read(name).matchAll(
      /^(?:async )?(?:const|let|class|function) (\w+)/gm,
    )) {
      assert.equal(seen.get(declared), undefined, name + ": " + declared);
      seen.set(declared, name);
    }
});

test("a French or English voice never reads another script", () => {
  const reply = (text, chosen) => ending({ kind: "reply", text }, chosen, "fr");
  assert.equal(reply("你好，我可以帮你打开文件。", "auto"), undefined);
  assert.equal(reply("你好，我可以帮你打开文件。", "en"), undefined);
  assert.equal(reply("The file 报告 is open.", "en").language, "en");
  assert.equal(ending({ kind: "reply", text: "Listening…" }, "en"), undefined);
});
