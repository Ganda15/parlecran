const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { bringSettings, spokenLanguage } = require("../app/first-start");

test("settings of the earlier name come along once, and nothing is removed", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "first-start-"));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const [from, to, documents] = ["Assistant Perso", "new", "docs"].map((n) =>
    path.join(dir, n),
  );
  const getPath = (name) => ({ appData: dir, userData: to, documents })[name];
  assert.equal(bringSettings(getPath), false);
  fs.mkdirSync(from);
  fs.mkdirSync(path.join(documents, "Assistant Perso"), { recursive: true });
  fs.writeFileSync(path.join(from, "preferences.json"), '{"language":"en"}');
  fs.writeFileSync(path.join(from, "Local State"), "state");
  assert.equal(bringSettings(getPath), true);
  const read = () =>
    JSON.parse(fs.readFileSync(path.join(to, "preferences.json"), "utf8"));
  assert.deepEqual(read(), {
    language: "en",
    notesFolder: path.join(documents, "Assistant Perso"),
  });
  assert.equal(fs.readFileSync(path.join(to, "Local State"), "utf8"), "state");
  assert(fs.existsSync(path.join(from, "preferences.json")));
  // A later change here is never overwritten.
  fs.writeFileSync(path.join(to, "preferences.json"), '{"language":"fr"}');
  assert.equal(bringSettings(getPath), false);
  assert.deepEqual(read(), { language: "fr" });
});

test("broken settings of the earlier name don't stop a first start", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "first-start-"));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  fs.mkdirSync(path.join(dir, "Assistant Perso"));
  fs.writeFileSync(path.join(dir, "Assistant Perso", "preferences.json"), "{");
  const to = path.join(dir, "new");
  assert.equal(
    bringSettings((name) => (name === "userData" ? to : dir)),
    false,
  );
  assert(!fs.existsSync(path.join(to, "preferences.json")));
});

test("people speak the language of the menus until they choose another", () => {
  const spoken = (config, locale) => spokenLanguage(config, locale).language;
  assert.equal(spoken({}, "fr"), "fr");
  assert.equal(spoken({}, "en"), "en");
  // Set by the earlier app, not by the person.
  const old = { language: "en", englishFirst: true };
  assert.equal(spoken(old, "fr"), "fr");
  assert(!("englishFirst" in spokenLanguage(old, "fr")));
  assert.equal(spoken({ language: "de", englishFirst: true }, "fr"), "de");
  // Chosen here.
  assert.equal(spoken({ language: "en" }, "fr"), "en");
  assert.equal(spoken({ language: "auto" }, "fr"), "auto");
  assert.equal(spoken({}, "ko"), undefined);
});
