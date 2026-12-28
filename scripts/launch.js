// Starts the app on its own, so no window has to stay open. The first time, it
// also puts an icon on the desktop that does the same without this script.
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const { join } = require("node:path");
const { setTimeout: pause } = require("node:timers/promises");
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
function launch(
  program,
  start = spawn,
  { awake, patience, log = "ignore", args = [root] },
) {
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  const since = Date.now();
  return new Promise((resolve, reject) => {
    const child = start(program, args, {
      cwd: root,
      env,
      detached: true,
      stdio: ["ignore", "ignore", log],
    });
    child.once("error", reject);
    child.once("exit", (code, signal) => {
      if (code) reject(Error("Parlecran closed with code " + code + "."));
      // Linux ends a program that gives up with a signal, without a code.
      if (signal) reject(Error("Parlecran closed with " + signal + "."));
    });
    child.unref();
    awake.answers(since, { patience }).then(resolve, reject);
  });
}
// On a Mac, the app has to be opened the way Finder does it. Started as a part of
// Terminal, it would only get the permissions of Terminal.
const opening = (bundle, file) => ({
  program: "/usr/bin/open",
  args: ["-n", "--stderr", file, bundle],
});
// Some Linux systems, such as recent Ubuntu, block the sandbox that Chromium
// needs. Its own message is long and technical. Never offer to run without it.
function reason(text, platform = process.platform) {
  if (platform === "linux" && /chrome-sandbox|SUID sandbox/.test(text))
    return [
      "Linux bloque la protection de l'application. La solution : docs/linux.md, partie « Si Linux bloque le demarrage ».",
      'Linux blocks the protection of the app. The solution: docs/linux.md, part "If Linux blocks the start".',
    ];
}
module.exports = { shortcut, launch, awakeFolder, opening, reason };

// People read one of the two languages.
const say = (french, english, to = console.log) => to(french + "\n" + english);

async function main() {
  const from = Date.now();
  require("./windows-helper").build();
  let program = require("electron");
  if (shortcut(program))
    say(
      "Icone sur le bureau : Parlecran. Utilisez-la la prochaine fois.",
      "Icon on the desktop: Parlecran. Use it next time.",
    );
  const folder = awakeFolder();
  const { Awake } = require("../app/awake");
  const { version } = require("../package.json");
  const awake = new Awake(folder, { version });
  fs.mkdirSync(folder, { recursive: true });
  const file = join(folder, "demarrage.txt");
  let start = { program, args: [root] };
  if (process.platform === "darwin") {
    const { MacApp } = require("./mac-app");
    const app = new MacApp({
      root,
      engine: join(program, "../../.."),
      version: require("electron/package.json").version,
    });
    program = app.executable;
    say("Je prepare l'application...", "Preparing the app...");
    const made = await app.install({
      end: async () => {
        if (await awake.end({ program })) await pause(1500);
      },
    });
    if (made.bundle)
      say(
        "Parlecran est dans le dossier Applications de votre dossier personnel. La prochaine fois : touches Commande et Espace, tapez Parlecran, puis Entree.",
        "Parlecran is in the Applications folder inside your home folder. Next time: press Command and Space, type Parlecran, then Enter.",
      );
    start = opening(app.bundle, file);
  }
  // Another version, often in another folder, would only show itself again.
  if (awake.outdated() && (await awake.end({ program }))) {
    say(
      "J'ai ferme l'autre version de Parlecran, qui etait encore ouverte.",
      "Closed the other version of Parlecran, which was still open.",
    );
    await pause(1500);
  }
  const ready = Date.now() - from;
  const log = fs.openSync(file, "w");
  const tell = () => {
    const text = fs.readFileSync(file, "utf8").trim();
    console.error(text.split(/\r?\n/).slice(-12).join("\n").slice(-2000));
    const known = reason(text);
    if (known) say(...known, console.error);
  };
  try {
    for (let tries = 0; tries < 2; tries++) {
      say(
        "J'attends la barre. Un ordinateur lent peut demander 3 minutes : ne fermez rien.",
        "Waiting for the bar. A slow computer can need 3 minutes: keep this open.",
      );
      const since = Date.now();
      const still = setInterval(() => {
        const seconds = Math.round((Date.now() - since) / 1000);
        console.log("Toujours en cours... Still working... " + seconds + " s");
      }, 20000);
      const open = await launch(start.program, spawn, {
        awake,
        patience: 90000,
        log,
        args: start.args,
      }).finally(() => clearInterval(still));
      if (open && awake.outdated()) {
        say(
          "Une autre version de Parlecran est encore ouverte. Redemarrez l'ordinateur, puis ouvrez ce fichier encore une fois.",
          "Another version of Parlecran is still open. Restart the computer, then open this file once more.",
          console.error,
        );
        return 1;
      }
      if (open) {
        say(
          `Parlecran ${version} est ouvert. Regardez en haut de votre ecran.`,
          `Parlecran ${version} is open. Look at the top of your screen.`,
        );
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
        say(
          "Parlecran n'a pas pu demarrer.",
          "Parlecran couldn't start.",
          console.error,
        );
        tell();
        return 1;
      }
      if (tries) break;
      say(
        "Rien ne s'affiche. Je le ferme et je recommence une fois.",
        "Nothing shows. Closing it and trying once more.",
      );
      await awake.end({ program });
      await pause(2000);
    }
    say(
      "Parlecran tourne, mais sa barre ne s'affiche pas.",
      "Parlecran is running, but its bar doesn't show.",
      console.error,
    );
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
