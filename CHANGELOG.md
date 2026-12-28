[← Parlécran](README.md) · [Français](#journal-des-versions) · [English](#english)

# Journal des versions

Les versions 0.1.0 à 0.1.14 ont été préparées le 27 décembre 2026. Chaque version dit si elle a été essayée sur un vrai ordinateur.

## 0.1.22

Préparée le 28 décembre 2026.

- **Défaut corrigé :** après « Autoriser », l'application pouvait s'arrêter avec « La cible a changé. Redemandez. », surtout quand la réponse d'avant s'écrivait encore. Maintenant, votre texte part si vous n'avez rien touché. Sinon, rien n'est envoyé : l'IA regarde de nouveau et vous repose la question.
- **Défaut corrigé :** pendant que la question restait ouverte, l'application pouvait croire que Google ne répondait plus.
- **Demandes qui se suivent :** « Et ses concurrents ? », « Fais pareil pour Apple », « Mets ça dans Word » reprennent le sujet d'avant. « Ouvre YouTube » seul s'arrête toujours là.
- **Demandes en plusieurs parties**, avec Gemini Live : l'IA note ce qui reste à faire et ce qu'elle a lu. L'application le lui rappelle à chaque image, aussi après une pause. Elle a 40 tours au lieu de 20 pour ces demandes. [Comment faire](docs/options.md#les-demandes-en-plusieurs-parties).
- L'IA doit chercher la réponse elle-même au lieu de vous demander comment faire.
- Si vous cliquez ou tapez ailleurs pendant la question, rien n'est envoyé.
- **Essayée sur un vrai PC Windows** avec Gemini Live : « Ouvre Perplexity, écris CAC 40 et envoie », puis « Et ses concurrents ? » marchent. Une longue demande, avec un aller et un retour entre deux sites, n'a été essayée qu'avec une IA simulée.

## 0.1.21

Préparée le 28 décembre 2026.

- **Défaut corrigé :** Windows peut afficher une application sans lui donner le clavier. L'application disait alors « Cliquez sur la fenêtre à utiliser », alors que vous n'aviez rien fait. Maintenant, elle regarde de nouveau l'écran, clique elle-même dans la fenêtre, puis continue. C'est vrai si aucune fenêtre n'a le clavier, si c'est une fenêtre cachée, ou si la fenêtre est à cheval sur deux écrans.
- **Défaut corrigé :** après « Ouvre Perplexity », l'IA croyait que Perplexity devait s'ouvrir dans un navigateur, même quand l'application est installée. Son premier texte était refusé. C'était pareil pour Claude, ChatGPT et Gemini.
- Quand une application s'ouvre sur un autre écran, l'IA voit cet écran tout de suite, même si l'application n'a pas le clavier.
- Un texte de l'IA ne va plus sur le bureau vide, où **Entrée** pouvait ouvrir une icône.
- Si c'est vous qui avez cliqué ou tapé, elle s'arrête toujours et vous demande.
- Essayée dans 17 situations simulées, sur un, deux et trois écrans : « Ouvre Perplexity, écris CAC 40 et envoie ».
- **Essayée sur un vrai PC Windows** : cette demande y marche. Une pause y a été vue à la demande suivante, corrigée dans la 0.1.22.

## 0.1.20

Préparée le 28 décembre 2026.

- **Un fichier de démarrage par système**, avec le nom du système : `Demarrer-Windows.cmd`, `Demarrer-Mac.command` et `Demarrer-Linux.sh`, qui est nouveau. Avant, Windows affichait presque le même nom pour les deux premiers. Une IA chez vous ou Gemini : c'est le même fichier.
- Sur Linux, si le système bloque le démarrage, la raison s'affiche tout de suite, en français et en anglais, au lieu d'environ 3 minutes d'attente. Le [guide Linux](docs/linux.md) donne la solution.
- `Demarrer-Linux.sh` a été essayé sous Linux, sur un écran virtuel. **Pas encore sur un vrai bureau Linux.**
- **Essayée sur un vrai PC Windows** : `Demarrer-Windows.cmd` ouvre l'application. Une pause inutile y a été vue après « Ouvre Perplexity », corrigée dans la 0.1.21.

## 0.1.19

Préparée le 28 décembre 2026.

- **Une IA gratuite sur votre PC peut maintenant montrer un bouton.** Quand vous entrez l'adresse d'Ollama sur votre PC, l'application le reconnaît et lui parle directement. « Montre-moi le bouton Enregistrer » pose une étiquette au bon endroit. Si vous aviez déjà connecté Ollama, refaites la connexion une fois.
- La connexion à Ollama est immédiate. Avant, sur un PC lent, elle pouvait échouer avec un message qui accusait à tort le réseau.
- **Vie privée :** un modèle d'Ollama qui travaille en ligne n'est plus proposé, et il est refusé, quand Ollama est sur votre PC.
- **Vie privée :** au démarrage, l'application ne télécharge plus de dictionnaire d'orthographe chez Google. Sans IA en ligne, elle démarre sans chercher aucune adresse Internet.
- Les demandes en deux parties, comme « Öffne YouTube und spiele Musik », sont reconnues en allemand, italien, espagnol, portugais et néerlandais. Choisissez d'abord votre langue dans **Réglages > Langues**. Les menus n'existent pas encore dans ces langues.
- La réponse « Marqué · Enregistrer » est dans votre langue, au lieu de commencer par « Marked ».
- **Pas encore essayée sur un vrai PC Windows.** Essayée sous Linux avec Ollama, sans réseau : [les essais](docs/gemini-ou-local.md#nos-premiers-essais). Les cinq langues ont été vérifiées avec des phrases écrites, pas avec de vraies voix.

## 0.1.18

Préparée le 28 décembre 2026.

- **Défaut corrigé, important :** pour ouvrir un site, l'IA tapait son adresse au clavier. Si une autre fenêtre était devant, par exemple une discussion avec Claude, l'adresse y était écrite et **envoyée**. Maintenant, un site s'ouvre directement par son nom ou son adresse, sans rien taper : « Ouvre YouTube », « Ouvre Google », « Ouvre youtube.com ».
- Si l'IA essaie quand même de taper dans le navigateur alors qu'une autre application est devant, rien n'est envoyé. Elle regarde de nouveau l'écran.
- « Google » ouvre le site Google, et « YouTube » le site YouTube, même si une application au nom plus long est installée.
- Avec plusieurs écrans, un simple clic de votre part ne bloque plus l'ouverture d'un site ou d'une application, comme avec un seul écran. Si vous êtes en train de taper, rien ne s'ouvre par-dessus.
- **Essayée sur un vrai PC Windows** : avec la fenêtre de Claude devant, « Ouvre YouTube » puis « Ouvre Google » ouvrent les deux sites.

## 0.1.17

Préparée le 28 décembre 2026.

- Sur Windows, la barre des tâches peut garder le clavier alors qu'une page est ouverte devant vous. L'application ne vous demande plus de cliquer sur la fenêtre : elle regarde de nouveau l'écran, clique elle-même dans la page, puis continue.
- Elle peut aller voir un troisième écran pour retrouver ce qu'elle vient d'ouvrir.
- Elle n'envoie plus **Entrée** à la barre des tâches, ce qui pouvait ouvrir une autre application.
- Si c'est vous qui avez cliqué, tapé ou touché l'écran, elle s'arrête toujours et vous demande.
- Le guide explique la case **Débloquer** de Windows, sans laquelle `Demarrer.cmd` peut rester fermé. La même aide est à côté du fichier, dans `Demarrer-aide-help.txt`.
- **Essayée sur un vrai PC Windows** : ouvrir YouTube puis chercher de la musique fonctionne, et `Demarrer.cmd` s'ouvre par double-clic si le ZIP a été débloqué avant d'être extrait. Une adresse a été tapée dans une autre fenêtre, corrigé dans la 0.1.18.

## 0.1.16

Préparée le 28 décembre 2026.

- Quand vous ouvrez une autre version, l'ancienne se ferme et la nouvelle prend sa place. Avant, si l'ancienne tournait encore dans un autre dossier, c'est elle qui revenait, sans rien dire.
- `Demarrer.cmd` dit quelle version est ouverte. Il prévient aussi s'il est encore dans le ZIP.
- Le petit code à la fin d'une pause contient la version.
- **Essayée sur un vrai PC Windows** : elle s'ouvre. Une pause inutile y a été vue, corrigée dans la 0.1.17.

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

Versions 0.1.0 to 0.1.14 were prepared on December 27, 2026. Each version says whether it was tried on a real computer.

## Version 0.1.22

Prepared on December 28, 2026.

- **Fixed:** after “Allow”, the app could stop with “The target changed. Ask again.”, mostly while the answer before was still being written. Now your text is sent if you touched nothing. Otherwise nothing is sent: the AI looks again and asks you again.
- **Fixed:** while the question was open, the app could believe that Google had stopped answering.
- **Requests that follow each other:** “And its competitors?”, “Do the same for Apple”, “Put that in Word” take the subject from before. “Open YouTube” alone still stops there.
- **Requests with several parts**, with Gemini Live: the AI writes down what is left to do and what it has read. The app repeats it with each picture, also after a pause. These requests get 40 rounds instead of 20. [How to do it](docs/options.md#requests-with-several-parts).
- The AI is told to look up the answer itself instead of asking you how.
- If you click or type elsewhere while the question is open, nothing is sent.
- **Tried on a real Windows PC** with Gemini Live: “Open Perplexity, write CAC 40 and send it”, then “And its competitors?” work. A long request, going back and forth between two sites, was only tried with a simulated AI.

## Version 0.1.21

Prepared on December 28, 2026.

- **Fixed:** Windows can show an app without giving it the keyboard. The app then said “Click the window you want to use”, although you had done nothing. Now it looks at the screen again, clicks in the window itself, and goes on. That's so if no window has the keyboard, if a hidden one has it, or if the window is half on two screens.
- **Fixed:** after “Open Perplexity”, the AI believed that Perplexity had to open in a browser, even when the app is installed. Its first text was refused. It was the same for Claude, ChatGPT and Gemini.
- When an app opens on another screen, the AI sees that screen at once, even if the app doesn't have the keyboard.
- The AI's text no longer goes to the empty desktop, where **Enter** could open an icon.
- If you clicked or typed yourself, it still stops and asks you.
- Tried in 17 simulated situations, on one, two and three screens: “Open Perplexity, write CAC 40 and send it”.
- **Tried on a real Windows PC**: this request works there. A pause was seen at the next request, fixed in 0.1.22.

## Version 0.1.20

Prepared on December 28, 2026.

- **One start file per system**, with the system in its name: `Demarrer-Windows.cmd`, `Demarrer-Mac.command` and `Demarrer-Linux.sh`, which is new. Before, Windows showed almost the same name for the first two. An AI at home or Gemini: it's the same file.
- On Linux, if the system blocks the start, the reason shows at once, in French and English, instead of after about 3 minutes. The [Linux guide](docs/linux.md#parlécran-on-linux) has the solution.
- `Demarrer-Linux.sh` was tried on Linux, on a virtual screen. **Not on a real Linux desktop yet.**
- **Tried on a real Windows PC**: `Demarrer-Windows.cmd` opens the app. A needless pause was seen there after “Open Perplexity”, fixed in 0.1.21.

## Version 0.1.19

Prepared on December 28, 2026.

- **A free AI on your PC can now point to a button.** When you enter the address of Ollama on your PC, the app recognizes it and talks to it directly. “Point to the Save button” puts a label in the right place. If you had already connected Ollama, connect it once more.
- Connecting to Ollama is immediate. Before, on a slow PC, it could fail with a message that wrongly blamed the network.
- **Privacy:** an Ollama model that works online is no longer offered, and is refused, when Ollama is on your PC.
- **Privacy:** when it starts, the app no longer downloads a spelling dictionary from Google. Without an online AI, it starts without looking for any internet address.
- Requests in two parts, such as “Öffne YouTube und spiele Musik”, are recognized in German, Italian, Spanish, Portuguese and Dutch. First choose your language in **Settings > Languages**. The menus don't exist in these languages yet.
- The answer “Marqué · Enregistrer” is in your language, instead of starting with “Marked”.
- **Not tried on a real Windows PC yet.** Tried on Linux with Ollama, without a network: [the trials](docs/gemini-ou-local.md#our-first-trials). The five languages were checked with written sentences, not with real voices.

## Version 0.1.18

Prepared on December 28, 2026.

- **Important fault corrected:** to open a website, the AI typed its address. If another window was in front, such as a chat with Claude, the address was written there and **sent**. Now a website opens directly by its name or address, without typing: “Open YouTube”, “Open Google”, “Open youtube.com”.
- If the AI still tries to type in the browser while another app is in front, nothing is sent. It looks at the screen again.
- “Google” opens the Google website and “YouTube” the YouTube website, even if an app with a longer name is installed.
- With several screens, a simple click of yours no longer blocks opening a website or an app, as with one screen. While you're typing, nothing opens on top.
- **Tried on a real Windows PC:** with the Claude window in front, “Open YouTube” and then “Open Google” open both websites.

## Version 0.1.17

Prepared on December 28, 2026.

- On Windows, the taskbar can keep the keyboard although a page is open in front of you. The app no longer asks you to click the window: it looks at the screen again, clicks in the page itself, and goes on.
- It can look at a third screen to find what it has just opened.
- It no longer sends **Enter** to the taskbar, which could open another app.
- If you clicked, typed or touched the screen yourself, it still stops and asks you.
- The guide explains the Windows box **Unblock**. Without it, `Demarrer.cmd` may not open. The same help is beside that file, in `Demarrer-aide-help.txt`.
- **Tried on a real Windows PC:** opening YouTube and then searching for music works, and `Demarrer.cmd` opens with a double-click if the ZIP was unblocked before it was extracted. An address was typed in another window, corrected in 0.1.18.

## Version 0.1.16

Prepared on December 28, 2026.

- When you open another version, the old one closes and the new one takes its place. Before, an old one that still ran in another folder came back instead, without a word.
- `Demarrer.cmd` says which version is open. It also warns if it is still inside the ZIP.
- The short code at the end of a pause contains the version.
- **Tried on a real Windows PC:** it opens. A needless pause was seen there, corrected in 0.1.17.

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
