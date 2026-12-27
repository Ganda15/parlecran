#!/bin/bash
# Ouvre Parlecran sur Mac. La premiere fois, installe ce qu'il faut dans ce dossier.
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js est introuvable. Installez la version 22.13 ou plus depuis https://nodejs.org"
  read -r -p "Appuyez sur Entree pour fermer."
  exit 1
fi
if [ ! -f node_modules/.package-lock.json ]; then
  echo "Premiere ouverture : installation des composants dans ce dossier..."
  if ! npm ci --ignore-scripts; then
    echo "L'installation a echoue. Copiez le texte ci-dessus."
    read -r -p "Appuyez sur Entree pour fermer."
    exit 1
  fi
fi
echo "Parlecran demarre. Vous pouvez fermer cette fenetre."
node scripts/launch.js || read -r -p "Quelque chose n'a pas marche. Appuyez sur Entree pour fermer."
