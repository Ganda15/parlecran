const { navigation, spoken } = require("./commands");
const { numberCommand } = require("./controls/numbers");
const { english, speaksFrench } = require("./french");

// Are these words a whole built-in command, so Opensky can act after a short
// pause? This only decides how long to wait. It never runs anything.
// “Click” can go on with “the second tab”, and typed words or a pressed key
// may be only the start. Those wait, and so does anything for the AI.
function complete(text, shortcuts, language) {
  if (["show", "hide"].includes(numberCommand(text, false, language)))
    return true;
  const step = shortcuts.peek(text, language);
  if (["scroll", "open", "copy_region"].includes(step?.action)) return true;
  const words = (speaksFrench(language) && english(text)) || spoken(text);
  return (
    step?.action === "press" && (navigation(step) || !/^press\b/.test(words))
  );
}
module.exports = { complete };
