#!/bin/bash
# Ouvre Parlecran sur Linux, dans un terminal : bash Demarrer-Linux.sh
# La premiere fois, installe ce qu'il faut dans ce dossier.
# Opens Parlecran on Linux, in a terminal: bash Demarrer-Linux.sh
# The first time, it installs what it needs in this folder.
cd "$(dirname "$0")" || exit 1
stop() {
  echo
  printf '%s\n' "$@"
  read -r -p "Entree pour fermer. Enter to close. "
  exit 1
}
if ! command -v node >/dev/null 2>&1; then
  stop "Node.js est introuvable. Installez-le depuis https://nodejs.org puis recommencez." \
    "Node.js is missing. Install it from https://nodejs.org then start again."
fi
if ! node -e 'const [a, b] = process.versions.node.split(".").map(Number); process.exit(a > 22 || (a === 22 && b >= 13) ? 0 : 1)'; then
  stop "Node.js est trop ancien. Il faut la version 22.13 ou plus : https://nodejs.org" \
    "Node.js is too old. It has to be 22.13 or later: https://nodejs.org"
fi
if [ ! -f node_modules/.package-lock.json ]; then
  if ! command -v npm >/dev/null 2>&1; then
    stop "npm est introuvable. Il est dans l'archive de https://nodejs.org ou dans le paquet npm." \
      "npm is missing. It comes with https://nodejs.org or in the npm package."
  fi
  echo "Premiere ouverture : installation des composants. Quelques minutes..."
  echo "First start: installing the components. A few minutes..."
  npm ci --ignore-scripts ||
    stop "L'installation a echoue. Copiez le texte ci-dessus et envoyez-le." \
      "The installation failed. Copy the text above and send it."
fi
if [ "$XDG_SESSION_TYPE" = wayland ]; then
  echo "Votre bureau utilise Wayland. Tous ne marchent pas : lisez docs/linux.md"
  echo "Your desktop uses Wayland. Not all of them work: read docs/linux.md"
elif ! command -v xdotool >/dev/null 2>&1; then
  echo "Pour cliquer et ecrire, il manque xdotool. Sur Ubuntu : sudo apt install xdotool"
  echo "To click and type, xdotool is missing. On Ubuntu: sudo apt install xdotool"
fi
node scripts/launch.js ||
  stop "Quelque chose n'a pas marche. Copiez le texte ci-dessus et envoyez-le." \
    "Something went wrong. Copy the text above and send it."
echo
echo "Vous pouvez fermer cette fenetre. You can close this window."
