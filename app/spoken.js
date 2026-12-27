// Reads an answer aloud with a voice installed on this computer. Chromium can
// also offer voices that work over the internet. Those are never used, so the
// words of an answer don't go anywhere they weren't before.
const base = (code) =>
  String(code || "")
    .toLowerCase()
    .split(/[-_]/)[0];
// Small words that only one of the two languages uses. “On” or “me” are in both.
const wordSet = (list) => new Set(list.split(" "));
const marks = {
  fr: wordSet(
    "le la les un une des du de au aux est sont et je il elle ils vous nous tu dans sur pour avec pas ne que qui quoi quel quelle où votre vos ton ta tes mon ma mes ce cette ces ça voici voilà bonjour merci oui non fait c'est j'ai s'il ouvre ouvert lance cherche trouve montre affiche clique tape appuie ferme descends remonte va mets écris",
  ),
  en: wordSet(
    "the is are was and i i'm i've it it's he she they you we in of to for with not don't that this these which what who how where your my an has have here there hello thanks yes no done open opened start search find show click type press close scroll go put write please",
  ),
};
// A person can use both languages, so the words decide first. Without a clear
// answer, keep the language of the request, then the usual one.
function textLanguage(text) {
  const found =
    text
      .toLowerCase()
      .replaceAll("’", "'")
      .match(/[\p{L}']+/gu) || [];
  let score = 0;
  for (const word of found) {
    // “L'écran” and “d'accord” are French too.
    if (marks.fr.has(word) || /^(?:l|d|qu|n|m|t|s|j)'\p{L}{2}/u.test(word))
      score++;
    else if (marks.en.has(word)) score--;
  }
  if (score) return score > 0 ? "fr" : "en";
  return /[éèêçœùà]/iu.test(text) ? "fr" : undefined;
}
function answerLanguage(text, chosen, usual) {
  const other = chosen && chosen !== "auto" ? base(chosen) : base(usual);
  if (/[^\p{Script=Latin}\P{L}]/u.test(text)) return other;
  return textLanguage(text) || other || "en";
}
function pickVoice(voices, language, exact) {
  const local = voices.filter(
    (v) => v.localService === true && base(v.lang) === language,
  );
  return (
    local.find((v) => v.lang.toLowerCase() === exact) ||
    local.find((v) => v.default) ||
    local[0]
  );
}
// Links, code and marks are for the eyes. A long answer stops at a sentence.
function readable(text, longest = 320) {
  const clean = text
    .replace(/```[\s\S]*?(?:```|$)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[*_`#>|]+/g, " ")
    .replace(/^\s*(?:[-•]|\d+[.)])\s+/gm, "")
    .replace(/([^.!?…:;,\s])\s*\n+/g, "$1. ")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= longest) return { text: clean, more: false };
  const start = clean.slice(0, longest);
  const stop = Math.max(...[". ", "! ", "? "].map((s) => start.lastIndexOf(s)));
  return {
    text:
      stop > 60 ? start.slice(0, stop + 1) : start.replace(/\s+\S*$/, "") + "…",
    more: true,
  };
}
// The app's own words after something worked. The screen already shows it.
const routine =
  /^(?:done|marked|stopped|listening|scroll sent|screenshot copied)\b(?:[.!…]?$| · )/i;
const notices = {
  fr: {
    notice: "Regardez la barre, j’ai un message pour vous.",
    paused: "Je suis en pause.",
    missed: "Je n’ai pas compris.",
  },
  en: {
    notice: "Please look at the bar.",
    paused: "I paused.",
    missed: "I didn’t catch that.",
  },
};
const continued = {
  fr: " La suite est à l’écran.",
  en: " The rest is on the screen.",
};
// What to say when a request ends, or nothing. `system` is the language of the
// request, or of the computer when that isn’t clear.
function ending({ kind, text }, chosen, system) {
  if (["done", "reply"].includes(kind)) {
    if (!text || routine.test(text)) return;
    const { text: words, more } = readable(text);
    if (!/\p{L}|\p{N}/u.test(words)) return;
    const language = answerLanguage(words, chosen, system);
    // A French or English voice makes noise out of Chinese or Arabic words.
    const count = (letters) => words.match(letters)?.length ?? 0;
    if (
      ["fr", "en"].includes(language) &&
      count(/\p{L}/gu) > 2 * count(/\p{Script=Latin}/gu)
    )
      return;
    return {
      language,
      text: more ? words + (continued[language] || "") : words,
    };
  }
  if (kind === "missed" && !text) return;
  // Somebody who chose French can still have asked this in English.
  const both = ["auto", "fr", "en"].includes(chosen || "auto");
  const usual = base(both ? system : chosen);
  const language = usual === "fr" ? "fr" : "en";
  const words = notices[language][kind];
  return words && { language, text: words };
}

class Voice {
  // `changed` hears when it starts and when the room is quiet again.
  constructor(synth, Utterance, changed = () => {}, options = {}) {
    Object.assign(this, { synth, Utterance, changed });
    // A window's own timers only work when they are called on the window.
    const {
      tail = 350,
      later = (run, ms) => setTimeout(run, ms),
      drop = (timer) => clearTimeout(timer),
    } = options;
    Object.assign(this, { tail, later, drop });
    this.speaking = false;
  }
  has(language) {
    try {
      return !!pickVoice(this.synth.getVoices(), language);
    } catch {
      return false;
    }
  }
  say(said) {
    this.hush();
    if (!said) return false;
    try {
      const { language, text } = said;
      const exact = { fr: "fr-fr", en: "en-us" }[language];
      const voice = pickVoice(this.synth.getVoices(), language, exact);
      // The wrong voice would read French words as if they were English.
      if (!voice) return false;
      const words = new this.Utterance(text);
      words.voice = voice;
      words.lang = voice.lang;
      this.current = words;
      const ended = () => {
        if (this.current !== words) return;
        this.current = null;
        this.quiet();
      };
      words.onend = words.onerror = ended;
      this.drop(this.timer);
      this.set(true);
      // An engine that never reports the end must not keep the microphone off.
      this.limit = this.later(() => this.hush(), 4000 + text.length * 120);
      this.synth.speak(words);
      return true;
    } catch {
      this.hush();
      return false;
    }
  }
  // Stop at once. The room still carries the last word for a moment.
  hush() {
    const was = this.current;
    this.current = null;
    try {
      if (was) this.synth.cancel();
    } catch {
      // Nothing is left to stop.
    }
    if (was) this.quiet();
  }
  quiet() {
    this.drop(this.limit);
    this.drop(this.timer);
    this.timer = this.later(() => this.set(false), this.tail);
  }
  set(speaking) {
    if (this.speaking === speaking) return;
    this.speaking = speaking;
    this.changed(speaking);
  }
}

if (typeof module !== "undefined")
  module.exports = {
    Voice,
    answerLanguage,
    ending,
    pickVoice,
    readable,
    textLanguage,
  };
