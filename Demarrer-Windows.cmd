@echo off
rem Ouvre Parlecran. La premiere fois, installe ce qu'il faut dans ce dossier.
title Parlecran
cd /d "%~dp0"
if not exist "package.json" goto zip
where node >nul 2>nul
if errorlevel 1 goto sansnode
if exist "node_modules\.package-lock.json" goto lancer
echo Premiere ouverture : installation des composants dans ce dossier...
call npm.cmd ci --ignore-scripts
if errorlevel 1 goto echec
:lancer
echo Parlecran demarre. Cette fenetre se ferme toute seule.
node scripts\launch.js
if errorlevel 1 goto echec
exit /b 0
:zip
echo Ce fichier est encore dans le ZIP. Fermez cette fenetre, faites un clic droit
echo sur le ZIP, puis Proprietes, cochez Debloquer et cliquez sur OK. Choisissez ensuite
echo Extraire tout, puis ouvrez Demarrer-Windows.cmd dans le nouveau dossier.
echo This file is still inside the ZIP. Close this window, right-click the ZIP,
echo choose Properties, tick Unblock and click OK. Then choose Extract All
echo and open Demarrer-Windows.cmd in the new folder.
pause
exit /b 1
:sansnode
echo Node.js est introuvable. Il faut la version 22.13 ou plus.
pause
exit /b 1
:echec
echo.
echo Quelque chose n'a pas marche. Copiez le texte ci-dessus et envoyez-le.
pause
exit /b 1
