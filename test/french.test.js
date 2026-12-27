const test = require("node:test");
const assert = require("node:assert/strict");
const { local, LocalCommands, validate } = require("../app/commands");
const { complete } = require("../app/complete");
const { numberCommand } = require("../app/controls/numbers");
const { pointTarget } = require("../app/controls/map");
const { spokenAnswer } = require("../app/controls/answer");
const { spokenStop } = require("../app/languages");

const at = (text, language = "fr") => local(text, language, "win32");
const open = (text) => ({ action: "open", text });
const press = (text) => ({ action: "press", text });
const scroll = (dy) => ({ action: "scroll", dy });

const works = {
  "Ouvre Chrome": open("chrome"),
  "Ouvre Google Chrome.": open("chrome"),
  "Tu peux ouvrir Word ?": open("word"),
  "S'il te plaît, ouvre la calculatrice": open("calculator"),
  "Lance l’application Spotify": open("spotify"),
  "ouvre mes téléchargements": open("downloads"),
  "Ouvre le dossier Documents": open("documents"),
  "Ouvre le bloc-notes": open("notepad"),
  "Ouvrez les paramètres, s'il vous plaît": open("settings"),
  "Est-ce que tu peux m'ouvrir l'explorateur de fichiers ?": open("files"),
  "Défile vers le bas": scroll(600),
  "fais défiler la page vers le haut": scroll(-600),
  Descends: scroll(600),
  "Descends un peu": scroll(200),
  "Descends encore un peu": scroll(200),
  "Remonte la page": scroll(-600),
  "un peu plus haut": scroll(-200),
  "Plus bas": scroll(600),
  "Va tout en bas de la page": press("ctrl+end"),
  "remonte tout en haut": press("ctrl+home"),
  "Va en haut de la page": press("ctrl+home"),
  "Nouvel onglet": press("primary+t"),
  "Ouvre un nouvel onglet": press("primary+t"),
  "Passe à l'onglet suivant": press("ctrl+tab"),
  "va à l’onglet 3": press("primary+3"),
  "Reviens en arrière": press("alt+left"),
  Dézoome: press("primary+-"),
  "Sélectionne tout": press("primary+a"),
  "Copie la sélection": press("primary+c"),
  "Appuie sur Entrée": press("enter"),
  "Appuie sur la touche supprimer": press("delete"),
  "Appuie sur la flèche du bas": press("down"),
  "Appuie sur Contrôle C": press("ctrl+c"),
  "appuie sur ctrl + maj + t": press("ctrl+shift+t"),
  "Capture d'écran": { action: "copy_region", x: 0, y: 0, w: 1000, h: 1000 },
  "Enregistre 10 secondes": { action: "record", seconds: 10 },
  "Clic droit": { action: "right_click" },
  "Tape : Bonjour, ça va ?": { action: "type", text: "Bonjour, ça va ?" },
  "tape « Élodie »": { action: "type", text: "Élodie" },
  "tape bonjour": { action: "type", text: "bonjour" },
};
test("French commands run on this computer, with or without a language chosen", () => {
  for (const [text, step] of Object.entries(works))
    for (const language of ["fr", "auto"]) {
      assert.deepEqual(at(text, language), step, text);
      // Word is only on the list on Windows, and this can run anywhere.
      if (step.text !== "word")
        assert.deepEqual(validate([at(text, language)]), [step], text);
    }
});

// The AI hears these word for word. None of them may act by itself.
const left = [
  "N'ouvre pas Chrome",
  "Ouvre pas Chrome",
  "Ouvre Chrome et cherche des chats",
  "Ouvre le document",
  "Ouvre Photoshop",
  "Lance la musique",
  "Ne descends pas",
  "Descends vers le haut",
  "Descends puis clique",
  "Monte le son",
  "Appuie sur Envoyer",
  "Appuie sur Suivant",
  "Appuie sur Supprimer",
  "Appuie sur le bouton 5",
  "Appuie sur Windows",
  "Appuie en haut",
  "Tape sur Envoyer",
  "Tape dans la recherche chats",
  "Tape le mot bonjour",
  "Écris un mail à Paul",
  "Enregistre",
  "Clique sur Envoyer",
  "Page suivante",
  "Supprime tout",
  "Ferme Chrome",
  "Va en bas de la rue",
];
test("anything more than a whole French command is left to the AI", () => {
  for (const text of left)
    for (const language of ["fr", "auto"])
      assert.equal(at(text, language), undefined, text);
});
test("another chosen language keeps French words for the AI", () => {
  assert.equal(at("Descends", "de"), undefined);
  assert.equal(at("Tape : bonjour", "de"), undefined);
  // English still works for somebody who mixes both.
  assert.deepEqual(at("open chrome"), open("chrome"));
  assert.deepEqual(at("scroll down a little"), scroll(200));
});
test("“encore un peu” only follows a scroll", () => {
  const commands = new LocalCommands(() => 1000);
  assert.equal(commands.peek("Encore un peu", "fr"), undefined);
  commands.completed({ action: "scroll", dy: -600 });
  assert.deepEqual(commands.peek("Encore un peu.", "fr"), scroll(-200));
});
test("a short pause is enough only after a finished French command", () => {
  const commands = new LocalCommands();
  for (const text of ["Descends", "Nouvel onglet", "Affiche les numéros"])
    assert.equal(complete(text, commands, "fr"), true, text);
  for (const text of ["Appuie sur contrôle C", "Tape bonjour", "Clique"])
    assert.equal(complete(text, commands, "fr"), false, text);
});
test("numbers and buttons can be named in French", () => {
  assert.equal(numberCommand("Affiche les numéros", false, "fr"), "show");
  assert.equal(numberCommand("cache les numéros", true, "auto"), "hide");
  assert.equal(numberCommand("Clique sur le 6", true, "fr"), 6);
  assert.equal(numberCommand("clique sur le numéro douze", true, "fr"), 12);
  assert.equal(numberCommand("Clique sur Envoyer", false, "fr"), undefined);
  assert.deepEqual(pointTarget("Montre-moi le bouton Envoyer", "fr"), {
    label: "Envoyer",
  });
  for (const text of [
    "Montre-moi comment faire",
    "Montre-moi le bouton Envoyer et clique dessus",
  ])
    assert.equal(pointTarget(text, "fr"), undefined);
});
test("French can stop and refuse, but approving stays as strict as before", () => {
  for (const text of ["Arrête", "arrête-toi !", "Arrête tout.", "arrete"])
    assert.ok(spokenStop(text), text);
  assert.equal(spokenStop("arrête la musique"), false);
  const words = { yes: "Allow", no: "Don’t allow" };
  for (const text of ["Non", "non merci", "Annule."])
    assert.equal(spokenAnswer(text, words), false);
  for (const text of ["Oui", "d'accord", "vas-y", "autorise"])
    assert.equal(spokenAnswer(text, words), null);
});
