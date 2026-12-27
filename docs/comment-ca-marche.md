[← Parlécran](../README.md) · [Français](#comment-ça-marche) · [English](#how-it-works)

# Comment ça marche

## Le trajet d'une demande

1. **Vous parlez ou vous écrivez** dans la petite barre.
2. **Commande simple ?** « Ouvre Chrome » ou « Descends un peu » s'exécute tout de suite sur l'ordinateur, sans IA. Avec Gemini Live, une demande dite à voix haute passe par Google.
3. **Sinon, l'IA reçoit** votre demande et une image de l'écran.
4. **L'IA propose une action** : cliquer à un endroit, écrire un texte, ouvrir une application.
5. **L'application vérifie** que l'action est permise et que la fenêtre n'a pas changé.
6. **Si c'est important**, elle vous demande : payer, envoyer, supprimer, déplacer, exécuter.
7. **Elle agit**, reprend une image et recommence si la tâche n'est pas finie.

L'IA ne touche jamais directement à votre ordinateur. Elle demande, et l'application décide.

```text
vous  ->  barre  ->  commande simple ?  -- oui -->  le PC agit
                          |
                         non
                          v
                 l'IA voit l'écran  ->  propose une action
                          ^                    |
                          |                    v
                nouvelle image  <-  le PC agit  <-  vérifie, et vous demande si c'est important
```

## Vérifier vous-même

| À vérifier | Comment | Résultat attendu |
| --- | --- | --- |
| Une commande simple | Écrivez « Ouvre la calculatrice » | La calculatrice s'ouvre |
| La vision | « Qu'est-ce qu'il y a sur mon écran ? » | Il décrit le bon écran |
| L'autorisation | Demandez de supprimer un fichier de test | Une question s'affiche. Répondez non : rien n'est supprimé |
| L'arrêt | Appuyez sur **Stop** pendant une tâche | Tout s'arrête |
| Un rapport | « Écris un rapport sur les abeilles » | Un fichier complet dans votre dossier |
| Les tests du code | `npm run check` dans le dossier | `fail 0` |

## Où est quoi dans le code

| Fichier | Rôle |
| --- | --- |
| [`app/i18n.js`](../app/i18n.js) | Le nom de l'application, en haut, et toutes les traductions |
| [`app/french.js`](../app/french.js) | Les commandes françaises |
| [`app/gemini.js`](../app/gemini.js), [`app/live-voice.js`](../app/live-voice.js) | La conversation et la voix de Gemini |
| [`app/start-apps.js`](../app/start-apps.js) | La recherche des applications installées |
| [`app/notes.js`](../app/notes.js) | Les rapports, la mémoire et le refus des secrets |
| [`app/controls`](../app/controls) | Les vérifications et les demandes d'autorisation |

Les autres pages de ce dossier `docs` viennent d'OpenSky 0.9.18. Elles commencent par l'essentiel en français, puis gardent le texte d'origine en anglais.

## Et sur un téléphone ?

**Parlécran ne marche pas sur Android, iPhone ou iPad.** Il est construit pour contrôler un ordinateur.

- **Android** permet à une application d'agir sur l'écran avec l'autorisation d'accessibilité, mais il faudrait écrire une autre application.
- **iPhone et iPad** ne permettent pas à une application d'en contrôler une autre.

Une application Android simple, pour parler à l'IA et lui montrer une photo, serait un projet séparé.

---

# How it works

## What happens to a request

1. **You speak or type** in the small bar.
2. **Is it a simple command?** “Open Chrome” or “Scroll down” runs on the computer at once, without an AI. With Gemini Live, a spoken request goes through Google.
3. **If not, the AI receives** your request and a picture of the screen.
4. **The AI proposes an action**: click somewhere, type a text, open an app.
5. **The app checks** that the action is allowed and that the window hasn't changed.
6. **If it matters**, the app asks you first: paying, sending, deleting, moving, running.
7. **It acts**, takes another picture and starts again if the task isn't finished.

The AI never touches your computer directly. It asks, and the app decides.

```text
you  ->  bar  ->  quick command?  -- yes -->  the PC acts
                       |
                       no
                       v
              the AI sees the screen  ->  proposes an action
                       ^                        |
                       |                        v
                 new picture  <-  the PC acts  <-  checks, and asks you if it matters
```

## Check it yourself

| To check | How | Expected result |
| --- | --- | --- |
| A simple command | Type “Open calculator” | The calculator opens |
| Vision | “What's on my screen?” | It describes the right screen |
| Permission | Ask it to delete a test file | A question appears. Say no: nothing is deleted |
| Stopping | Press **Stop** during a task | Everything stops |
| A report | “Write a report about bees” | A complete file in your folder |
| The code's tests | `npm run check` in the folder | `fail 0` |

## Where things are in the code

| File | Role |
| --- | --- |
| [`app/i18n.js`](../app/i18n.js) | The name of the app, at the top, and every translation |
| [`app/french.js`](../app/french.js) | The French commands |
| [`app/gemini.js`](../app/gemini.js), [`app/live-voice.js`](../app/live-voice.js) | The conversation and Gemini's voice |
| [`app/start-apps.js`](../app/start-apps.js) | Finding the installed apps |
| [`app/notes.js`](../app/notes.js) | Reports, memory and refusing secrets |
| [`app/controls`](../app/controls) | The checks and the permission questions |

The other pages in this `docs` folder come from OpenSky 0.9.18. They start with the main points in French, then keep the original English text.

## What about phones?

**Parlécran doesn't work on Android, iPhone or iPad.** It is built to control a computer.

- **Android** lets an app act on the screen with the accessibility permission, but that would be a different app to write.
- **iPhone and iPad** don't let one app control another.

A simple Android app, to talk to the AI and show it a photo, would be a separate project.
