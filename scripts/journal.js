// npm run journal: the middle and the longest time for each kind of entry.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { summary } = require("../app/timing-log");
const { productName } = require("../package.json");

const base =
  process.platform === "win32"
    ? process.env.APPDATA
    : process.platform === "darwin"
      ? path.join(os.homedir(), "Library", "Application Support")
      : process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config");
const file = path.join(base, productName, "journal", "temps.jsonl");
if (!fs.existsSync(file)) {
  console.log("Pas encore de journal : " + file);
} else {
  const names = [
    [/^action command/, "Demande écrite, première action"],
    [/^action voice/, "Demande parlée, première action"],
    [/^end command/, "Demande écrite, fin"],
    [/^end voice/, "Demande parlée, fin"],
    [/^screen/, "Écran"],
  ];
  const rows = summary(fs.readFileSync(file, "utf8")).map((row) => {
    let name = row.name;
    for (const [match, text] of names) name = name.replace(match, text);
    return {
      Mesure: name,
      Nombre: row.count,
      "Médiane (ms)": row.median,
      "Pire (ms)": row.worst,
    };
  });
  console.table(rows);
  console.log(file);
}
