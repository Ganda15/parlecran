[← Parlécran](README.md) · [Français](#journal-des-versions) · [English](#english)

# Journal des versions

Les versions 0.1.0 à 0.1.14 ont été préparées le 27 décembre 2026. Elles ont été essayées en privé avant la publication.

## 0.1.16

Préparée le 28 décembre 2026.

- Quand vous ouvrez une autre version, l'ancienne se ferme et la nouvelle prend sa place. Avant, si l'ancienne tournait encore dans un autre dossier, c'est elle qui revenait, sans rien dire.
- `Demarrer.cmd` dit quelle version est ouverte. Il prévient aussi s'il est encore dans le ZIP.
- Le petit code à la fin d'une pause contient la version.
- **Pas encore essayée sur un vrai PC.**

## 0.1.15

Préparée le 28 décembre 2026.

- Sur Windows, une fenêtre qui passe devant toute seule n'est plus prise pour votre geste. Avant, l'application s'arrêtait alors avec « La cible a changé », par exemple si la souris avait bougé un peu au même moment.
- Même chose quand une page change de champ toute seule, ou tarde à répondre.
- Un clic, une touche ou un doigt sur l'écran compte toujours comme votre geste.
- Le petit code à la fin d'une pause dit mieux pourquoi elle a eu lieu.
- **Pas encore essayée sur un vrai PC.** Vérifiée avec les tests automatiques et des conversations simulées.

## 0.1.14

- Version Mac à essayer : une vraie application **Parlecran**, avec son nom, son icône et ses propres autorisations. Voir [le guide](docs/mac.md).
- Le démarrage parle français et anglais.
- Rien d'autre ne change sur Windows.
- **Pas encore essayée sur un vrai Mac.**

## 0.1.13

- « Ouvre YouTube » ouvre seulement YouTube. Une ancienne demande n'est plus reprise.
- « Ferme la fenêtre » et « Mets la vidéo en pause » sont comprises.
- **Essayée sur un vrai PC Windows**, en français et en anglais.

## 0.1.9 à 0.1.12

- Moins de pauses inutiles avec plusieurs écrans : l'application regarde de nouveau avant de s'arrêter.
- Elle ne prend plus son propre clic pour le vôtre.
- **Continuer la tâche** reprend la demande en cours.

## 0.1.5 à 0.1.8

- La conversation continue quand Google coupe la connexion au bout de quelques minutes.
- La langue change sans redémarrer.
- Un démarrage lent peut se terminer, au lieu d'être relancé.
- Une seule langue par page dans les réglages.

## 0.1.1 à 0.1.4

- La réponse reste dans la langue que vous parlez.
- La demande est suivie jusqu'au bout au lieu de s'arrêter après la première étape.
- Les pages de réglages sont mieux rangées.

## 0.1.0

- Première version, basée sur OpenSky 0.9.18 : interface et commandes en français, voix naturelle de Gemini, « Regarde l'écran 2 », ouverture des applications installées, rapports et mémoire en Markdown.

---

# English

Versions 0.1.0 to 0.1.14 were prepared on December 27, 2026. They were tried in private before publication.

## Version 0.1.16

Prepared on December 28, 2026.

- When you open another version, the old one closes and the new one takes its place. Before, an old one that still ran in another folder came back instead, without a word.
- `Demarrer.cmd` says which version is open. It also warns if it is still inside the ZIP.
- The short code at the end of a pause contains the version.
- **Not tried on a real PC yet.**

## Version 0.1.15

Prepared on December 28, 2026.

- On Windows, a window that comes forward by itself is no longer taken for something you did. Before, the app then stopped with “The target changed”, for example if the mouse had moved a little at the same time.
- The same goes for a page that moves to another box by itself, or is slow to answer.
- A click, a key or a finger on the screen still counts as something you did.
- The short code at the end of a pause says better why it happened.
- **Not tried on a real PC yet.** Checked with the automated tests and simulated conversations.

## Version 0.1.14

- A Mac version to try: a real **Parlecran** app, with its name, its icon and its own permissions. See [the guide](docs/mac.md#parlécran-on-a-mac).
- The start window speaks French and English.
- Nothing else changes on Windows.
- **Not tried on a real Mac yet.**

## Version 0.1.13

- “Open YouTube” only opens YouTube. An earlier request is no longer picked up again.
- “Close the window” and “Pause the video” are understood.
- **Tried on a real Windows PC**, in French and English.

## Versions 0.1.9 to 0.1.12

- Fewer needless pauses with several screens: the app looks again before it stops.
- It no longer takes its own click for yours.
- **Carry on** continues the request in progress.

## Versions 0.1.5 to 0.1.8

- The conversation continues when Google ends the connection after a few minutes.
- The language changes without a restart.
- A slow start can finish instead of being started again.
- One language per page in the settings.

## Versions 0.1.1 to 0.1.4

- The answer stays in the language you speak.
- A request is followed to the end instead of stopping after the first step.
- The settings pages are better organized.

## Version 0.1.0

- First version, based on OpenSky 0.9.18: French interface and commands, Gemini's natural voice, “Look at screen 2”, opening installed apps, reports and memory in Markdown.
