// Starts the app on its own, so no window has to stay open. The first time, it
// also puts an icon on the desktop that does the same without this script.
const { spawn, spawnSync } = require("node:child_process");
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
// Resolves once it's clear that the app stays open. A second start ends at once
// without an error, because it only brings the first one forward.
function launch(program, start = spawn, patience = 4000) {
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  return new Promise((resolve, reject) => {
    const child = start(program, [root], {
      cwd: root,
      env,
      detached: true,
      stdio: "ignore",
    });
    const timer = setTimeout(resolve, patience);
    child.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.once("exit", (code) => {
      clearTimeout(timer);
      if (code) reject(Error("Parlecran closed with code " + code + "."));
      else resolve();
    });
    child.unref();
  });
}
module.exports = { shortcut, launch };

if (require.main === module) {
  require("./windows-helper").build();
  const program = require("electron");
  if (shortcut(program))
    console.log(
      "Icone sur le bureau : Parlecran. Utilisez-la la prochaine fois.",
    );
  launch(program).then(
    () => process.exit(0),
    (error) => {
      console.error(error.message);
      process.exit(1);
    },
  );
}
