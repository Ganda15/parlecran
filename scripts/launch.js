// Starts the app on its own, so no window has to stay open. The first time, it
// also puts an icon on the desktop that does the same without this script.
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const { join } = require("node:path");
const root = join(__dirname, "..");

// Paths travel as environment variables. A space or a quote in a folder name
// can't change the script that way.
const script = [
  "$ErrorActionPreference = 'Stop'",
  "$file = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Parlecran.lnk'",
  "$link = (New-Object -ComObject WScript.Shell).CreateShortcut($file)",
  "$link.TargetPath = $env:PERSO_PROGRAM",
  "$link.Arguments = [char]34 + $env:PERSO_ROOT + [char]34",
  "$link.WorkingDirectory = $env:PERSO_ROOT",
  "$link.IconLocation = $env:PERSO_ICON",
  "$link.Save()",
].join("; ");
function shortcut(program, run = spawnSync, platform = process.platform) {
  if (platform !== "win32") return false;
  const { status } = run(
    "powershell.exe",
    ["-NoProfile", "-NonInteractive", "-Command", script],
    {
      windowsHide: true,
      stdio: "ignore",
      env: {
        ...process.env,
        PERSO_PROGRAM: program,
        PERSO_ROOT: root,
        PERSO_ICON: join(root, "assets", "icon.ico"),
      },
    },
  );
  return status === 0;
}
// Where the app writes that somebody can see it. See app/awake.js.
function awakeFolder(env = process.env, platform = process.platform) {
  const base =
    platform === "win32"
      ? env.APPDATA
      : platform === "darwin"
        ? join(env.HOME || "", "Library", "Application Support")
        : env.XDG_CONFIG_HOME || join(env.HOME || "", ".config");
  return join(base || "", "Parlecran");
}
// Resolves once somebody can see the app, with false if that never happens. A
// second start ends at once without an error, because the first one shows itself.
function launch(program, start = spawn, { awake, patience, log = "ignore" }) {
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  const since = Date.now();
  return new Promise((resolve, reject) => {
    const child = start(program, [root], {
      cwd: root,
      env,
      detached: true,
      stdio: ["ignore", "ignore", log],
    });
    child.once("error", reject);
    child.once("exit", (code) => {
      if (code) reject(Error("Parlecran closed with code " + code + "."));
    });
    child.unref();
    awake.answers(since, { patience }).then(resolve, reject);
  });
}
module.exports = { shortcut, launch, awakeFolder };

async function main() {
  const from = Date.now();
  require("./windows-helper").build();
  const program = require("electron");
  if (shortcut(program))
    console.log(
      "Icone sur le bureau : Parlecran. Utilisez-la la prochaine fois.",
    );
  const ready = Date.now() - from;
  const folder = awakeFolder();
  const { Awake } = require("../app/awake");
  const awake = new Awake(folder);
  fs.mkdirSync(folder, { recursive: true });
  const file = join(folder, "demarrage.txt");
  const log = fs.openSync(file, "w");
  const tell = () => {
    const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
    console.error(lines.slice(-12).join("\n").slice(-2000));
  };
  try {
    for (let tries = 0; tries < 2; tries++) {
      console.log(
        "J'attends la barre. Un PC lent peut demander 3 minutes : ne fermez rien.",
      );
      const since = Date.now();
      const still = setInterval(() => {
        const seconds = Math.round((Date.now() - since) / 1000);
        console.log("Toujours en cours... " + seconds + " s");
      }, 20000);
      const open = await launch(program, spawn, {
        awake,
        patience: 90000,
        log,
      }).finally(() => clearInterval(still));
      if (open) {
        console.log("Parlecran est ouvert. Regardez en haut de votre ecran.");
        const { took } = awake.read();
        // Long starts happen on some computers. This says which part it was.
        if (took)
          console.log(
            "Demarrage : " +
              ["preparation", "moteur", "systeme", "fenetres", "page", "barre"]
                .map((name, i) => [name, [ready, ...took][i] ?? 0])
                .map(([name, ms]) => name + " " + (ms / 1000).toFixed(1) + " s")
                .join(", "),
          );
        return 0;
      }
      if (awake.read().failed) {
        console.error("Parlecran n'a pas pu demarrer.");
        tell();
        return 1;
      }
      if (tries) break;
      console.log("Rien ne s'affiche. Je le ferme et je recommence une fois.");
      await awake.end({ program });
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
    console.error("Parlecran tourne, mais sa barre ne s'affiche pas.");
  } catch (error) {
    console.error(error.message);
  }
  tell();
  return 1;
}
if (require.main === module)
  main().then(
    (code) => process.exit(code),
    (error) => {
      console.error(error.message);
      process.exit(1);
    },
  );
