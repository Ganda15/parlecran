[← Parlécran](../README.md) · [Français](#toutes-les-options) · [English](#english)

# Toutes les options

Ouvrez les réglages avec un **clic droit** sur l'icône de Parlécran, puis **Réglages**. Chaque changement est enregistré tout de suite.

## Les réglages

| Réglage | Ce que vous choisissez | Conseil |
| --- | --- | --- |
| **Votre IA** | Le service et le modèle. **Changer** permet d'en essayer un autre : l'ancien reste connecté jusqu'à ce que le nouveau marche | [Comparer les IA](comparaison.md) |
| **Voix** | Activer la voix, écouter dès l'ouverture, lire les réponses à voix haute, choisir la voix de Gemini : Sulafat, Achird, Charon, Kore ou Puck | Laissez l'écoute dès l'ouverture désactivée si vous ouvrez des documents privés |
| **Langues** | La langue des menus, et séparément la langue que vous parlez | Avec Gemini Live, **Automatique** attend du français et de l'anglais. Vous parlez allemand, espagnol, italien, portugais, néerlandais ou une autre langue ? Choisissez-la. Choisissez aussi **Français** si l'IA se trompe souvent de langue |
| **Demander avant** | **Seulement quand c'est important**, **Chaque clic et chaque touche** ou **Jamais** | Gardez le premier choix. Évitez **Jamais** |
| **Accès** | Ce que Parlécran a le droit d'utiliser. **Vérifier mon ordinateur** teste l'écran, le pointeur et la voix, sans rien cliquer ni enregistrer | À ouvrir en premier quand quelque chose ne marche pas |
| **Raccourci** | Ctrl + Espace au départ | Changez-le si une autre application l'utilise déjà |
| **Afficher Parlécran dans** | Zone de notification, barre des tâches ou les deux | Les deux, au début |
| **Ouvrir au démarrage** | Lancer Parlécran avec l'ordinateur | Désactivé au départ |

## Dans « Plus »

| Réglage | À quoi ça sert |
| --- | --- |
| **Ce que vous pouvez dire** | La liste des commandes rapides |
| **Consignes** | Vos préférences, en 3 000 caractères au maximum : « Réponds en phrases courtes ». Elles partent chez l'IA avec vos demandes. N'y mettez pas de mot de passe |
| **Notes et mémoire** | Le dossier des rapports et de `Memory.md`. Vous pouvez choisir un dossier dans votre coffre Obsidian |
| **Écran à partager jusqu'à la fermeture** | Suivre l'écran que vous utilisez, ou rester sur un écran précis. Visible avec plusieurs écrans |
| **Une seule fenêtre** | L'IA ne voit que la fenêtre choisie. La voix et plusieurs commandes ne sont pas disponibles dans ce mode |
| **Souris plus lente** | Suivre les mouvements plus facilement |
| **Partager le nom des boutons** | Aide l'IA à trouver un bouton. Un nom peut contenir un texte privé |
| **Mises à jour** | Parlécran ne cherche pas de mise à jour tout seul. Téléchargez une nouvelle version depuis ce dépôt |
| **Recommencer l'installation** | Revoir l'écran d'accueil |

## Les commandes rapides

Tapées, elles s'exécutent sur votre PC, sans IA. Avec Gemini Live, votre voix passe toujours par Google, même pour une commande simple.

| Pour | Dites ou tapez |
| --- | --- |
| Ouvrir | « Ouvre Chrome », « Ouvre la calculatrice », « Ouvre le dossier Téléchargements » |
| Se déplacer | « Descends », « Remonte un peu », « Va tout en bas » |
| Naviguer | « Nouvel onglet », « Onglet suivant », « Rouvre l'onglet fermé », « Reviens en arrière », « Barre d'adresse » |
| Zoomer | « Zoome », « Dézoome », « Zoom normal » |
| Écrire | « Tape : Bonjour à tous », « Appuie sur Entrée », « Appuie sur Ctrl + C » |
| Texte | « Sélectionne tout », « Copie la sélection », « Mets la sélection en gras » |
| Cliquer par numéro | « Affiche les numéros », puis « Clique sur le 6 » |
| Montrer | « Montre-moi le bouton Enregistrer » |
| Capturer | « Capture d'écran », « Enregistre 5 secondes » |

La phrase entière doit correspondre. Sinon, la demande part chez votre IA. La liste technique complète, en anglais : [commands.md](commands.md).

## Les demandes en plusieurs parties

Avec Gemini Live, vous pouvez tout demander en une phrase : « Cherche le prix du pass sur les deux sites, compare, puis reviens sur le premier ». L'IA note les parties qui restent et ce qu'elle a lu, par exemple un prix. L'application lui rappelle ces notes à chaque nouvelle image. Elles restent en mémoire pendant la demande, ne sont pas enregistrées sur votre PC, et passent par Google comme le reste de la conversation.

- **Continuer :** « Et ses concurrents ? », « Fais pareil pour Apple » ou « Mets ça dans Word » reprennent le sujet de la demande d'avant.
- **Une seule chose :** « Ouvre YouTube » ouvre YouTube et s'arrête là.
- **Une limite :** après 40 tours, ou 20 sans plan, l'application s'arrête et vous demande si elle doit continuer.
- **Vos accords :** envoyer, payer ou supprimer demande toujours votre accord, à chaque fois.

C'est nouveau dans la version 0.1.22. Une demande qui suit la précédente a été essayée sur un vrai PC Windows avec Gemini Live. Une longue demande, avec un aller et un retour, n'a été essayée qu'avec une IA simulée.

## Les rapports et la mémoire

Seulement avec Gemini.

- « Écris un rapport complet sur les énergies renouvelables » crée un fichier Markdown daté dans votre dossier.
- « Retiens que je travaille le matin » ajoute une ligne à `Memory.md`. Parlécran relit ce fichier au début des conversations suivantes, donc **son contenu part chez Google**.
- Parlécran ajoute des fichiers. Il ne lit pas, ne modifie pas et ne supprime pas vos autres notes.
- Un texte avec une clé API courante, une clé privée ou un numéro de carte est refusé. Un mot de passe ordinaire n'est pas reconnu.

## Avec plusieurs écrans

- « Regarde l'écran 2 » montre l'autre écran à l'IA, puis elle répond ou agit dessus. Seulement avec Gemini.
- Faites glisser la barre pour la placer ailleurs. Si elle ne doit pas changer d'écran, choisissez l'écran dans **Plus**.
- L'IA voit un seul écran à la fois.

## Quand il s'arrête

| Ce que vous voyez | Pourquoi | Que faire |
| --- | --- | --- |
| **En pause** | Vous avez cliqué, tapé ou changé de fenêtre pendant qu'il travaillait | Cliquez sur la bonne fenêtre, puis **Continuer la tâche** |
| Une question | L'action peut payer, envoyer, supprimer, déplacer ou enregistrer | Lisez-la, puis autorisez ou refusez |
| Il ne vous entend pas | Le micro est fermé ou n'est pas autorisé | **Réglages > Accès > Vérifier mon ordinateur** |
| Rien ne s'ouvre | Le démarrage peut être lent | Attendez 3 minutes avant de cliquer de nouveau |

**Stop** ou la touche Échap arrête tout, à tout moment. Un clic déjà fait ne peut pas être annulé.

---

# English

Open the settings with a **right-click** on the Parlécran icon, then **Settings**. Every change is saved at once.

## The settings

| Setting | What you choose | Advice |
| --- | --- | --- |
| **Your AI** | The service and the model. **Switch** lets you try another one. The old one stays connected until the new one works | [Compare the AIs](comparaison.md#english) |
| **Voice** | Turn voice on, start listening when the app opens, read answers aloud, choose Gemini's voice: Sulafat, Achird, Charon, Kore or Puck | Keep listening at opening off if you open private documents |
| **Languages** | The language of the menus and, separately, the language you speak | With Gemini Live, **Automatic** expects French and English. Do you speak German, Spanish, Italian, Portuguese, Dutch or another language? Choose it. Also choose **English** if the AI often gets the language wrong |
| **Ask before** | **Only when it matters**, **Every click and keystroke** or **Never** | Keep the first choice. Avoid **Never** |
| **Access** | What Parlécran may use. **Check my computer** tests the screen, pointer and voice, without clicking or recording | Open this first when something doesn't work |
| **Shortcut** | Ctrl + Space at first | Change it if another app already uses it |
| **Show Parlécran in** | Tray, taskbar or both | Both, at the beginning |
| **Open at login** | Start Parlécran with the computer | Off at first |

## Under “More”

| Setting | What it does |
| --- | --- |
| **What you can say** | The list of quick commands |
| **Instructions** | Your preferences, up to 3,000 characters: “Answer in short sentences”. They go to the AI with your requests. Don't put a password here |
| **Notes and memory** | The folder for reports and `Memory.md`. You can choose a folder in your Obsidian vault |
| **Screen to share until you quit** | Follow the screen you're using, or stay on one screen. Shown when you have several screens |
| **One window only** | The AI only sees the window you choose. Voice and several commands are unavailable in this mode |
| **Slower mouse** | Makes the movements easier to follow |
| **Share button names** | Helps the AI find a button. A name can contain private text |
| **Updates** | Parlécran doesn't look for updates by itself. Download a new version from this repository |
| **Set up again** | See the welcome screen again |

## Quick commands

When typed, they run on your PC without an AI. With Gemini Live, your voice always goes through Google, even for a simple command.

| To | Say or type |
| --- | --- |
| Open | “Open Chrome”, “Open calculator”, “Open downloads folder” |
| Move around | “Scroll down”, “Scroll up a little”, “Scroll to the bottom” |
| Browse | “New tab”, “Next tab”, “Reopen closed tab”, “Go back”, “Address bar” |
| Zoom | “Zoom in”, “Zoom out”, “Reset zoom” |
| Write | “Type Hello everyone”, “Press enter”, “Press ctrl+c” |
| Text | “Select all”, “Copy selection”, “Bold the selection” |
| Click by number | “Show numbers”, then “Click 6” |
| Capture | “Screenshot”, “Record 5 seconds” |

The whole sentence has to match. Otherwise the request goes to your AI. The full technical list: [commands.md](commands.md).

## Requests with several parts

With Gemini Live, you can ask for everything in one sentence: “Look up the price of the pass on both sites, compare them, then go back to the first one”. The AI writes down the parts that are left and what it has read, such as a price. The app repeats these notes to it with each new picture. They stay in memory during the request, aren't saved on your PC, and go through Google like the rest of the conversation.

- **Going on:** “And its competitors?”, “Do the same for Apple” or “Put that in Word” take the subject from the request before.
- **Only one thing:** “Open YouTube” opens YouTube and stops there.
- **A limit:** after 40 rounds, or 20 without a plan, the app stops and asks you whether to go on.
- **Your approval:** sending, paying or deleting still asks you, each time.

This is new in version 0.1.22. A request that follows another was tried on a real Windows PC with Gemini Live. A long request, going back and forth, was only tried with a simulated AI.

## Reports and memory

With Gemini only.

- “Write a full report about renewable energy” creates a dated Markdown file in your folder.
- “Remember that I work in the morning” adds a line to `Memory.md`. Parlécran reads this file at the start of the next conversations, so **its content goes to Google**.
- Parlécran adds files. It doesn't read, change or delete your other notes.
- Text with a common API key, a private key or a card number is refused. An ordinary password isn't recognized.

## With several screens

- “Look at screen 2” shows the other screen to the AI, which then answers or acts there. With Gemini only.
- Drag the bar to place it somewhere else. To keep it on one screen, choose the screen under **More**.
- The AI sees one screen at a time.

## When it stops

| What you see | Why | What to do |
| --- | --- | --- |
| **Paused** | You clicked, typed or changed windows while it was working | Click the right window, then **Carry on** |
| A question | The action can pay, send, delete, move or record | Read it, then allow or refuse |
| It doesn't hear you | The microphone is off or not allowed | **Settings > Access > Check my computer** |
| Nothing opens | The start can be slow | Wait 3 minutes before you click again |

**Stop** or the Escape key ends everything at any time. A click that already happened can't be undone.
