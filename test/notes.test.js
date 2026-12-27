const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { Notes } = require("../app/notes");

function setup(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const folder = path.join(root, "vault");
  return {
    root,
    folder,
    notes: new Notes(
      () => folder,
      () => new Date(2026, 11, 27),
    ),
  };
}

test("a note is a new file, and never replaces one", (t) => {
  const { folder, notes } = setup(t);
  assert.equal(notes.save("Bees", "They fly."), "2026-12-27 Bees.md");
  assert.equal(notes.save("Bees", "# Bees\nMore."), "2026-12-27 Bees (2).md");
  const read = (name) => fs.readFileSync(path.join(folder, name), "utf8");
  assert.equal(read("2026-12-27 Bees.md"), "# Bees\n\nThey fly.\n");
  assert.equal(read("2026-12-27 Bees (2).md"), "# Bees\nMore.\n");
});

test("a title can't leave the folder", (t) => {
  const { root, folder, notes } = setup(t);
  for (const title of [
    "../../x",
    "..\\..\\x",
    "C:\\Windows\\x",
    "a:b",
    "...",
    "CON",
  ])
    notes.save(title, "text");
  assert.deepEqual(fs.readdirSync(root), ["vault"]);
  assert.equal(fs.readdirSync(folder).length, 6);
  for (const name of fs.readdirSync(folder))
    assert.match(name, /^2026-12-27 [^\\/:]+\.md$/);
});

test("it remembers facts and reads nothing else", (t) => {
  const { folder, notes } = setup(t);
  assert.equal(notes.recall(), "");
  notes.save("Private", "secret");
  notes.remember("Answer in\nEnglish");
  assert.equal(notes.recall(), "- 2026-12-27: Answer in English");
  for (let i = 0; i < 30; i++) notes.remember(i + " " + "x".repeat(400));
  assert(notes.recall().length <= 4000);
  assert.match(notes.recall(), /: 29 x/);
  assert.equal(fs.readdirSync(folder).length, 2);
});

test("a key or a card number is never written", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const notes = new Notes(() => dir);
  for (const text of [
    "The key is AIza" + "x".repeat(35),
    "sk-" + "a1".repeat(20),
    "-----BEGIN RSA PRIVATE KEY-----",
    "Card 4242 4242 4242 4242",
  ]) {
    assert.throws(() => notes.remember(text), /key or a card/, text);
    assert.throws(() => notes.save("Title", text), /key or a card/, text);
  }
  assert.deepEqual(fs.readdirSync(dir), []);
  // Other long numbers are fine, such as a parcel or a phone number.
  notes.remember("Parcel 1234 5678 9012 3456, phone 06 12 34 56 78");
  assert.match(notes.recall(), /Parcel/);
});
