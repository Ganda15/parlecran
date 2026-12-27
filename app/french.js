// French words for the built-in commands. A whole request becomes the English
// command that means the same, and commands.js still decides if it can run.
// Anything else returns nothing, so the AI gets it word for word. Never match
// a fragment: “n’ouvre pas Chrome” or an added step must not act.
const plain = (text) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replaceAll("’", "'")
    .replace(/\s+/g, " ")
    .trim();
const polite = "(?:s'il (?:te|vous) plait|stp|svp|merci)";
function sentence(input) {
  let text = plain(input).replace(/\s*[.!?…。]+$/u, "");
  text = text
    .replace(/^(?:(?:dis|ok|he|hey|salut|bonjour),? )?open ?sky[,.!]? /, "")
    .replace(new RegExp("^" + polite + ",? "), "")
    .replace(
      /^(?:est-ce que )?(?:(?:tu (?:peux|pourrais)|vous (?:pouvez|pourriez))|(?:peux|pourrais)[- ]tu|(?:pouvez|pourriez)[- ]vous) (?:me |m')?/,
      "",
    );
  return text.replace(new RegExp(",? " + polite + "$"), "").trim();
}

const names = {
  calculatrice: "calculator",
  calendrier: "calendar",
  agenda: "calendar",
  messagerie: "mail",
  mail: "mail",
  mails: "mail",
  "e-mails": "mail",
  courriel: "mail",
  courriels: "mail",
  "boite mail": "mail",
  "bloc-notes": "notepad",
  "bloc notes": "notepad",
  "explorateur de fichiers": "files",
  explorateur: "files",
  fichiers: "files",
  navigateur: "browser",
  "navigateur web": "browser",
  "navigateur internet": "browser",
  internet: "browser",
  google: "browser",
  parametres: "settings",
  reglages: "settings",
  "parametres windows": "settings",
  "parametres de windows": "settings",
  musique: "music",
  camera: "camera",
  "appareil photo": "camera",
};
const folders = {
  bureau: "desktop",
  telechargements: "downloads",
  telechargement: "downloads",
  documents: "documents",
  images: "pictures",
  photos: "pictures",
  videos: "videos",
};
const has = (table, key) => Object.hasOwn(table, key);
const article = "(?:l'|(?:le|la|les|mon|ma|mes) )?";
const opening = new RegExp(
  "^(?:ouvr(?:e|es|ez|ir)|(lanc|demarr)(?:e|es|ez|er))(?:[- ]moi)? " +
    article +
    "(?:(application|appli|app|logiciel|programme|dossier) (?:de |des |du )?" +
    article +
    ")?(.+)$",
);
function open(text) {
  const match = opening.exec(text);
  if (!match) return;
  const [, launch, kind, name] = match;
  // “Lance la musique” means play it, which opening the app doesn't do.
  if (launch && name === "musique") return;
  if (kind !== "dossier") {
    if (has(names, name)) return "open " + names[name];
    if (has(folders, name) && !kind && !launch) return "open " + folders[name];
  }
  if (kind === "dossier")
    return has(folders, name) ? `open ${folders[name]} folder` : undefined;
  // Names such as Chrome or Word are the same. Only listed ones will open.
  if (/^[a-z][a-z ]*$/.test(name)) return `open ${name} app`;
}

const little = "(?:un (?:tout )?petit peu|un peu|legerement)";
const page = "(?: (?:dans )?(?:la page|l'ecran|cette page))?";
const scrolls = new RegExp(
  "^(?:(?:(?:fais|faites|faire)(?:[- ]moi)? defiler|defil(?:e|es|ez|er))|" +
    "(descend(?:s|ez|re)?|redescend(?:s|ez|re)?)|((?:re)?mont(?:e|es|ez|er)))" +
    `${page}( encore)?(?: (${little}))?` +
    `(?: (?:vers le|en|plus) (bas|haut))?${page}( encore)?(?: (${little}))?$`,
);
const nudge = new RegExp(`^(?:encore )?(${little} )?plus (bas|haut)$`);
function scroll(text) {
  const short = nudge.exec(text);
  if (short)
    return `scroll ${short[2] === "bas" ? "down" : "up"}${short[1] ? " a little" : ""}`;
  const match = scrolls.exec(text);
  if (!match) return;
  const [, down, up, , before, side, , after] = match;
  if ((down && side === "haut") || (up && side === "bas")) return;
  const direction = up || side === "haut" ? "up" : "down";
  return `scroll ${direction}${before || after ? " a little" : ""}`;
}

const go = "(?:va|vas|allez|aller|passe|passez|passer|reviens|retourne) ";
const phrases = [
  [
    `(?:${go}|descends |defile )?(?:jusqu'|tout )en bas(?: de (?:la|cette) page)?|${go}en bas de (?:la|cette) page`,
    "scroll to the bottom",
  ],
  [
    `(?:${go}|remonte |monte )?(?:jusqu'|tout )en haut(?: de (?:la|cette) page)?|${go}en haut de (?:la|cette) page`,
    "scroll to the top",
  ],
  ["encore un (?:petit )?peu|un (?:petit )?peu plus", "a little more"],
  ["(?:ouvre |ouvrir |ouvrez )?(?:un )?nouvel onglet", "new tab"],
  [`(?:${go}a l')?onglet suivant`, "next tab"],
  [`(?:${go}a l')?onglet precedent`, "previous tab"],
  [`(?:${go}au )?dernier onglet`, "last tab"],
  [
    "(?:rouvre|rouvrir|rouvrez) (?:l'onglet ferme|le dernier onglet(?: ferme)?)",
    "reopen closed tab",
  ],
  [
    `(?:${go}(?:dans|a|sur) la |selectionne la )?barre d'adresse`,
    "address bar",
  ],
  ["(?:re)?cherche(?:r|z)? dans (?:la|cette) page", "find on page"],
  ["zoome(?:r|z)?|zoom avant", "zoom in"],
  ["dezoome(?:r|z)?|zoom arriere", "zoom out"],
  ["(?:reinitialise(?:r|z)? le zoom|zoom normal|taille reelle)", "reset zoom"],
  ["selectionne(?:r|z)? tout|tout selectionner", "select all"],
  ["copie(?:r|z)? (?:la selection|le texte selectionne)", "copy selection"],
  [
    "mets la selection en gras|mets (?:le texte|la selection) en gras",
    "bold the selection",
  ],
  ["mets (?:le texte|la selection) en italique", "italicize the selection"],
  ["souligne(?:r|z)? la selection", "underline the selection"],
  ["(?:reviens|retourne|va|revenir|retour) en arriere", "go back"],
  ["(?:va|aller) en avant", "go forward"],
  ["change(?:r|z)? d'application", "switch apps"],
  [`(?:${go}au )?debut de (?:la )?ligne`, "start of line"],
  [`(?:${go}a la )?fin de (?:la )?ligne`, "end of line"],
  ["clique(?:r|z)?", "click"],
  ["(?:fais un )?clic droit", "right click"],
  ["(?:fais un )?double[- ]clic|double[- ]clique(?:r|z)?", "double click"],
  ["(?:fais |faire |prends |prendre )?(?:une )?capture d'ecran", "screenshot"],
  [
    "(?:affiche|montre)(?:r|z)?(?:[- ]moi)? les (?:numeros|chiffres)",
    "show numbers",
  ],
  ["(?:cache|masque|enleve)(?:r|z)? les (?:numeros|chiffres)", "hide numbers"],
].map(([source, command]) => [new RegExp(`^(?:${source})$`), command]);

const keys = {
  entree: "enter",
  echap: "escape",
  echappement: "escape",
  espace: "space",
  tab: "tab",
  tabulation: "tab",
  suppr: "delete",
  haut: "up",
  bas: "down",
  gauche: "left",
  droite: "right",
  ctrl: "ctrl",
  controle: "ctrl",
  control: "ctrl",
  alt: "alt",
  maj: "shift",
  majuscule: "shift",
  shift: "shift",
  windows: "meta",
};
// These words are on buttons too, so they need “la touche” in front.
const named = {
  supprimer: "delete",
  effacer: "backspace",
  "retour arriere": "backspace",
  debut: "home",
  fin: "end",
  "page suivante": "pagedown",
  "page precedente": "pageup",
};
const modifiers = ["ctrl", "alt", "shift", "meta"];
function press(text) {
  const match =
    /^(?:appuie[sr]?|appuyez|appuyer|presse[rz]?)(?: sur)? (?:(la touche|les touches) )?(.+)$/.exec(
      text,
    );
  if (!match) return;
  const [, touch, words] = match;
  if (touch && has(named, words)) return "press " + named[words];
  const arrow =
    /^(?:la )?fleche (?:du |de |vers (?:le |la )|a )?(haut|bas|gauche|droite)$/.exec(
      words,
    );
  if (arrow) return "press " + keys[arrow[1]];
  const parts = words.split(/ ?\+ ?| (?:et |plus )?/).map((word) => {
    if (has(keys, word)) return keys[word];
    return /^[a-z0-9]$/.test(word) ? word : undefined;
  });
  // “En haut” is a place. Alone, a direction needs “la touche” or “flèche”.
  if (parts.length === 1 && has(keys, words) && !touch)
    if (["up", "down", "left", "right"].includes(parts[0])) return;
  if (parts.includes(undefined) || parts.length > 4) return;
  if (!parts.slice(0, -1).every((key) => modifiers.includes(key))) return;
  if (modifiers.includes(parts.at(-1))) return;
  return "press " + parts.join("+");
}

const counting =
  "un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize".split(
    " ",
  );
function other(text) {
  const tab = /^(?:(?:va|passe) a l')?onglet (?:numero )?([1-9])$/.exec(text);
  if (tab) return "tab " + tab[1];
  const film =
    /^enregistre(?:r|z)? (?:l'ecran (?:pendant )?)?(\d+) secondes?$/.exec(text);
  if (film) return `record ${film[1]} seconds`;
  const pick =
    /^clique(?:r|z)? (?:sur )?(?:le )?(?:numero )?(\d+|[a-z]+)$/.exec(text);
  if (!pick) return;
  const number = /^\d/.test(pick[1])
    ? pick[1]
    : counting.indexOf(pick[1]) + 1 || undefined;
  if (number) return "click " + number;
}

// The English command for a whole French one, or nothing.
function english(input) {
  if (typeof input !== "string" || input.length > 120) return;
  const text = sentence(input);
  return (
    phrases.find(([pattern]) => pattern.test(text))?.[1] ??
    scroll(text) ??
    press(text) ??
    other(text) ??
    open(text)
  );
}
// “Tape : …” types exactly what follows, with its accents and capitals.
// “Tape sur Envoyer” and “tape dans la recherche” ask for something else.
const elsewhere =
  /^(?:sur|dans|à|a|au|aux|le|la|les|l['’]|un|une|des|du|de|ce|cet|cette|ça|mon|ma|mes|moi)(?:\s|$|(?<=['’]))/i;
function dictated(input) {
  const match = /^\s*tape(?:z|r)?(\s*:\s*|\s+)([\s\S]+)$/i.exec(input);
  if (!match || !match[2].trim()) return;
  const quoted = /^[«“"]\s*([\s\S]+?)\s*[»”"]\s*$/.exec(match[2]);
  if (quoted) return quoted[1];
  if (match[1].includes(":")) return match[2];
  return elsewhere.test(match[2]) ? undefined : match[2];
}
// “Montre-moi le bouton Envoyer”: only a named button, not a question.
function pointed(input) {
  const text = input
    .trim()
    .replaceAll("’", "'")
    .replace(/\s*[.!?]+$/, "");
  return /^(?:montre(?:z)?(?:[- ]moi)?(?: où est)?|où est) le bouton (.{1,96})$/iu.exec(
    text,
  )?.[1];
}
const speaksFrench = (language = "auto") => ["auto", "fr"].includes(language);

module.exports = { english, dictated, pointed, speaksFrench };
