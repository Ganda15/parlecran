const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Updates } = require("../app/updates");
const manifest = require("../package.json");

test("this copy has its own name, so it never shares settings with Opensky", () => {
  assert.equal(manifest.name, "parlecran");
  assert.equal(manifest.productName, "Parlecran");
  assert.equal(manifest.build.appId, "app.parlecran.desktop");
  assert.equal(manifest.build.publish, null);
});

test("this copy never looks for the author's updates", async () => {
  const asked = [];
  const updates = new Updates({
    off: true,
    app: { getVersion: () => "0.9.18", isPackaged: true },
    ask: async (question) => void asked.push(question),
    request: () => assert.fail("no request may leave the computer"),
    busy: () => false,
  });
  updates.schedule(true);
  assert.equal(updates.timer, undefined);
  assert.equal(updates.shouldTell(undefined), false);
  await updates.check();
  await updates.check(false);
  assert.equal(asked.length, 1);
  assert.equal(asked[0].action, undefined);
});

test("only the listed voices of Gemini can be chosen", () => {
  const { setOption } = require("../app/options");
  assert.equal(setOption({}, "geminiVoice", "Kore").geminiVoice, "Kore");
  assert.throws(() => setOption({}, "geminiVoice", "Nobody"));
});

test("the interface has five languages to choose from", () => {
  const { setOption } = require("../app/options");
  assert.equal(setOption({}, "uiLanguage", "fr").uiLanguage, "fr");
  assert.throws(() => setOption({}, "uiLanguage", "xx"));
});

test("a French interface shows the name of this app, not the original's", () => {
  const { appName, language, tables, translate } = require("../app/i18n");
  assert.equal(language("fr-FR"), "fr");
  assert.equal(translate("fr", "Quit Opensky"), "Quitter " + appName);
  assert.equal(translate("en", "Quit Opensky"), "Quit " + appName);
  // A name that comes from outside is never changed.
  assert.equal(
    translate("fr", "Opening {name}", { name: "Opensky" }),
    "Ouverture de Opensky",
  );
  for (const text of Object.values(tables.fr))
    assert.doesNotMatch(text, / [?!:;]|« | »/, "a plain space in: " + text);
});
