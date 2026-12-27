const fs = require("node:fs");
const path = require("node:path");

// This app was called “Assistant Perso” before. Bring its settings along once,
// with the file that Windows needs to read a saved key. Nothing is removed.
// Call it before Electron is ready, because it reads that file then.
function bringSettings(getPath) {
  try {
    const from = path.join(getPath("appData"), "Assistant Perso");
    const to = getPath("userData");
    const saved = path.join(from, "preferences.json");
    const target = path.join(to, "preferences.json");
    if (fs.existsSync(target) || !fs.existsSync(saved)) return false;
    const config = JSON.parse(fs.readFileSync(saved, "utf8"));
    // Reports and memory stay where they are.
    const notes = path.join(getPath("documents"), "Assistant Perso");
    if (!config.notesFolder && fs.existsSync(notes)) config.notesFolder = notes;
    fs.mkdirSync(to, { recursive: true });
    const state = path.join(from, "Local State");
    if (fs.existsSync(state))
      fs.copyFileSync(state, path.join(to, "Local State"));
    fs.writeFileSync(target, JSON.stringify(config), { mode: 0o600 });
    return true;
  } catch {
    // Without them, the app starts like the first time.
    return false;
  }
}
// People speak the language of the menus until they choose another one. The
// earlier app set English by itself, so that choice was never theirs.
function spokenLanguage(config, locale) {
  const { englishFirst, ...rest } = config;
  if (!["fr", "en"].includes(locale)) return rest;
  if (!rest.language || (englishFirst && rest.language === "en"))
    return { ...rest, language: locale };
  return rest;
}
// Menus in one language and answers in another look like a mistake. Somebody who
// spoke the language of the menus goes on speaking the new one. Any other
// choice, such as Automatic, stays.
function voiceFollows(config, from, to) {
  return config.language === from ? { ...config, language: to } : config;
}
module.exports = { bringSettings, spokenLanguage, voiceFollows };
