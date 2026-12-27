// npm run guetteur: how soon does this computer notice a change on screen?
// Nothing is saved or sent. The shared screen stays in this process.
const { app, BrowserWindow, desktopCapturer, session } = require("electron");
const { join } = require("node:path");

app.setPath("userData", process.argv.at(-1));
const say = (value) => Math.round(value) + " ms";
function line(name, times, count) {
  const sorted = [...times].sort((a, b) => a - b);
  if (!sorted.length) return `${name} : aucun changement vu sur ${count}`;
  return (
    `${name} : ${sorted.length}/${count} vus, ` +
    `médiane ${say(sorted[Math.floor((sorted.length - 1) / 2)])}, ` +
    `pire ${say(sorted.at(-1))}`
  );
}
app.whenReady().then(async () => {
  let passed = false;
  try {
    session.defaultSession.setDisplayMediaRequestHandler(
      async (_, callback) => {
        const [source] = await desktopCapturer.getSources({
          types: ["screen"],
          thumbnailSize: { width: 0, height: 0 },
        });
        callback(source ? { video: source } : null);
      },
    );
    const win = new BrowserWindow({
      width: 900,
      height: 600,
      alwaysOnTop: true,
      webPreferences: { sandbox: true, backgroundThrottling: false },
    });
    await win.loadFile(join(__dirname, "watch-bench.html"));
    const result = await win.webContents.executeJavaScript("measure()", true);
    const { count, size, watcher, settled, everySecond, cost } = result;
    console.log(`\nÉcran partagé : ${size.join(" x ")}`);
    console.log(line("Guetteur, changement vu", watcher, count));
    console.log(line("Guetteur, écran stable", settled, count));
    console.log(line("Une image par seconde", everySecond, count));
    console.log(
      `Coût d'un regard : ${cost.toFixed(1)} ms, 10 fois par seconde`,
    );
    const median = [...watcher].sort((a, b) => a - b)[
      Math.floor((watcher.length - 1) / 2)
    ];
    passed = watcher.length === count && median < 200;
    console.log(
      passed
        ? "Objectif atteint : tous vus, médiane sous 200 ms."
        : "Objectif non atteint : il fallait tous les voir, médiane sous 200 ms.",
    );
  } catch (error) {
    console.error("La mesure a échoué : " + error.message);
  }
  app.exit(passed ? 0 : 1);
});
