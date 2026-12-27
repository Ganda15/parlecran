@echo off
rem Ouvre Parlecran. La premiere fois, installe ce qu'il faut dans ce dossier.
title Parlecran
cd /d "%~dp0"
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
:sansnode
echo Node.js est introuvable. Il faut la version 22.13 ou plus.
pause
exit /b 1
:echec
echo.
echo Quelque chose n'a pas marche. Copiez le texte ci-dessus et envoyez-le.
pause
exit /b 1
