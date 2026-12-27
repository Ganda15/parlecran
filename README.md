<p align="center"><img src="assets/icon.png" width="96" alt=""></p>
<h1 align="center">Parlécran</h1>
<p align="center"><b>Parlez à votre ordinateur, en français.</b><br>Talk to your computer, in French or English.</p>
<p align="center"><a href="#français">Français</a> · <a href="#english">English</a></p>

---

## Français

Parlécran est un assistant pour Windows, avec une version pour Mac à essayer. Il vous écoute, voit votre écran, vous répond avec une voix naturelle et peut cliquer, écrire, faire défiler et ouvrir vos applications.

> **Version d'essai 0.1.14.** Parlécran est basé sur [OpenSky 0.9.18](https://github.com/saadkamal/opensky/tree/v0.9.18), de Saad Kamal et des contributeurs d'OpenSky, sous [licence MIT](LICENSE). Ce n'est pas une version officielle d'OpenSky, et son auteur n'en assure pas l'assistance.

**Aller à :** [Ce que vous pouvez demander](#ce-que-vous-pouvez-demander) · [Installer](#installer-sur-windows) · [Gemini](#ajouter-gemini) · [À faire, à ne pas faire](#à-faire-et-à-ne-pas-faire) · [Choisir une IA](#quelle-ia-choisir-) · [Mesures](#les-mesures) · [Limites](#limites-connues)

### Ce que vous pouvez demander

| Vous dites | Ce qui se passe |
| --- | --- |
| « Ouvre YouTube », puis « Cherche de la musique relaxante », puis « Lance la première vidéo » | Il ouvre, écrit, clique et vérifie après chaque étape |
| « Qu'est-ce qu'il y a sur mon écran ? » | Il décrit ou explique ce qu'il voit |
| « Regarde l'écran 2 et explique ce tableau » | Il regarde un autre écran, un seul à la fois |
| « Ouvre Perplexity » | Il ouvre une application installée. Les terminaux et les outils système sont exclus |
| « Écris-moi une leçon sur les abeilles » | Il enregistre un fichier dans votre dossier, par exemple un coffre Obsidian |
| « Retiens que je préfère les réponses courtes » | Il ajoute une ligne à `Memory.md`, que vous pouvez modifier |
| « Descends un peu », « Nouvel onglet » | Commandes rapides. Tapées, elles marchent sans IA |

| Il explique ce qu'il voit | Il demande avant de supprimer |
| --- | --- |
| ![Parlécran explique un tableau de dépenses sur le deuxième écran](media/reponse.jpg) | ![Parlécran demande la permission avant de supprimer un fichier](media/question.jpg) |

*Les fenêtres de Parlécran sont les vraies. Le bureau et les réponses sont des exemples.*

Toutes les possibilités et tous les réglages : [docs/options.md](docs/options.md).

**Ce que Parlécran ajoute à OpenSky :** l'interface et les commandes en français, la voix naturelle de Gemini, « Regarde l'écran 2 », l'ouverture des applications installées, les rapports et la mémoire. Le contrôle du bureau, les demandes d'autorisation et la connexion aux différentes IA viennent d'OpenSky.

### Où ça marche ?

| Appareil | État |
| --- | --- |
| Windows 10 et 11 | **Essayé sur un vrai PC**, un seul, avec Gemini : ouvrir des sites, chercher, lancer une vidéo, changer de langue |
| Mac, macOS 13 ou plus | Version à essayer, avec sa propre application. **Pas encore essayée sur un vrai Mac.** Voir [le guide](docs/mac.md) |
| Linux | Les tests automatiques passent. Pas essayé sur un vrai bureau |
| Android, iPhone, iPad | Non. Voir [pourquoi](docs/comment-ca-marche.md#et-sur-un-téléphone-) |

### Installer sur Windows

Il faut [Node.js](https://nodejs.org/) 22.13 ou plus.

1. En haut de cette page, cliquez sur **Code**, puis **Download ZIP**.
2. Faites un clic droit sur le ZIP, puis **Extraire tout**. Ne lancez rien depuis l'intérieur du ZIP.
3. Si OpenSky est ouvert, quittez-le : les deux utilisent le même raccourci.
4. Double-cliquez sur `Demarrer.cmd`. La première fois, comptez plusieurs minutes de téléchargement.
5. Ensuite, utilisez l'icône **Parlecran** du bureau.

**Ctrl + Espace** affiche ou masque la petite barre, en haut de l'écran. Windows peut afficher un avertissement, car l'application n'est pas signée.

### Installer sur Mac

Installez [Node.js](https://nodejs.org/), téléchargez le ZIP, puis suivez [le guide Mac](docs/mac.md) : six étapes, puis trois autorisations.

### Ajouter Gemini

Chaque personne utilise **sa propre clé**.

1. Ouvrez [Google AI Studio](https://aistudio.google.com/api-keys) et créez une clé API.
2. Dans l'écran d'accueil de Parlécran, choisissez **Utiliser une clé API** et collez-la.
3. Choisissez le modèle **Gemini 4 Live**, celui qui vous entend et vous parle.
4. Appuyez sur **Ctrl + Espace**, cliquez sur le micro et demandez : « Qu'est-ce qu'il y a sur mon écran ? »

**Prix.** L'application est gratuite. Google fixe ses propres prix et ses limites gratuites : voir sa [page de prix](https://ai.google.dev/gemini-api/docs/pricing). Si la facturation est activée, le temps où le micro est ouvert est payant, même en silence.

**En Europe.** Les [conditions de Google](https://ai.google.dev/gemini-api/terms) demandent d'utiliser les services payants quand on met une application à disposition de personnes de l'Espace économique européen, de Suisse ou du Royaume-Uni. Nous n'avons pas de réponse certaine pour une application où chacun apporte sa clé. Lisez ces conditions avant un usage autre que personnel.

### À faire et à ne pas faire

| À faire | À ne pas faire |
| --- | --- |
| Demander une chose à la fois | Laisser l'assistant agir seul sur un site inconnu |
| Laisser la souris et le clavier pendant qu'il travaille. Sinon, il se met en pause | Ouvrir votre banque, vos e-mails ou un mot de passe quand le micro est ouvert avec Gemini |
| Appuyer sur **Stop** dès que vous avez fini | Dicter un mot de passe ou un numéro de carte |
| Lire chaque question avant d'autoriser | Régler **Demander avant** sur **Jamais** |
| Fixer une limite de dépense chez Google | Mettre votre clé dans ce dépôt, un message ou une capture d'écran |
| Vérifier un rapport avant de l'utiliser | Croire l'IA sur parole pour la santé, le droit ou l'argent |

Les risques et les solutions sont dans [SECURITY.md](SECURITY.md).

### Quelle IA choisir ?

| Votre priorité | Choix conseillé | Ce qu'il faut savoir |
| --- | --- | --- |
| La conversation la plus naturelle | **Gemini 4 Live** | Voix et écran chez Google, micro ouvert |
| Rien chez une entreprise d'IA | **Votre propre IA**, sur PC ou serveur | Plus lente, chacun parle à son tour |
| Un abonnement ChatGPT déjà payé | **ChatGPT** | Compte dans votre forfait |
| Aucun compte, aucune IA | **Commandes rapides** tapées | Actions simples seulement |

Avec Parlécran, seul **Gemini Live** a été essayé sur un vrai PC. Vitesse, prix et données de chaque IA : [docs/comparaison.md](docs/comparaison.md). Pour un PC puissant ou un serveur : [docs/serveur.md](docs/serveur.md).

### Les mesures

| Mesure | Résultat | Où |
| --- | --- | --- |
| Tests automatiques | 1 889 réussis, 0 échec, 10 ignorés | Linux, version 0.1.14 |
| Conversations simulées de six demandes | 233 terminées sur 240, contre 13 avec la 0.1.12 | PC et IA simulés |
| Gemini 4 Live, de la fin de la phrase à la première action | 1,31 s en médiane, sur 4 essais | Mesure d'OpenSky, sur un Mac |
| Une heure avec 30 demandes et 10 minutes de micro ouvert | environ 1,03 $ | Estimation d'OpenSky |

Une simulation n'est pas un taux de réussite sur votre PC. Détails et façon de refaire les mesures : [docs/mesures.md](docs/mesures.md).

### Limites connues

- Le démarrage peut être lent. Sur le PC d'essai, il a pris jusqu'à 3 minutes environ. La cause n'est pas encore connue.
- L'IA ne voit pas deux écrans en même temps.
- Les rapports, la mémoire et « Regarde l'écran 2 » marchent seulement avec Gemini.
- « Ouvre Claude » et les rapports complets ont été corrigés, et restent à confirmer sur un vrai PC.
- La reconnaissance vocale locale demande qu'OpenSky soit installé sur le même PC, ou [une installation à part](docs/local.md#add-voice-with-whisper).
- Certaines commandes avancées, comme `learn workflow`, se tapent encore en anglais.
- L'application n'est pas signée, et aucun spécialiste n'a vérifié sa sécurité.

### Participer

Les essais sur Mac et les corrections de français sont les plus utiles. Voir [CONTRIBUTING.md](CONTRIBUTING.md) et [le journal des versions](CHANGELOG.md). Le code de Parlécran a été écrit avec l'aide d'une IA. Pour le projet d'origine, adressez-vous à [OpenSky](https://github.com/saadkamal/opensky).

---

## English

Parlécran is an assistant for Windows, with a Mac version to try. It listens, sees your screen, answers with a natural voice, and can click, type, scroll and open your apps. The name joins *parle* (speak) and *écran* (screen).

> **Trial version 0.1.14.** Parlécran is based on [OpenSky 0.9.18](https://github.com/saadkamal/opensky/tree/v0.9.18) by Saad Kamal and the OpenSky contributors, under the [MIT license](LICENSE). It is not an official OpenSky version, and its author doesn't support it.

**Go to:** [What you can ask](#what-you-can-ask) · [Install](#install-on-windows) · [Gemini](#add-gemini) · [Do and don't](#do-and-dont) · [Choose an AI](#which-ai-should-you-choose) · [Measurements](#measurements) · [Limits](#known-limits)

### What you can ask

| You say | What happens |
| --- | --- |
| “Open YouTube”, then “Search for relaxing music”, then “Play the first video” | It opens, types, clicks and checks after each step |
| “What's on my screen?” | It describes or explains what it sees |
| “Look at screen 2 and explain this table” | It looks at another screen, one at a time |
| “Open Perplexity” | It opens an installed app. Terminals and system tools are excluded |
| “Write me a lesson about bees” | It saves a file in your folder, for example an Obsidian vault |
| “Remember that I prefer short answers” | It adds a line to `Memory.md`, which you can edit |
| “Scroll down”, “New tab” | Quick commands. When typed, they work without an AI |

| It explains what it sees | It asks before it deletes |
| --- | --- |
| ![Parlécran explains a table of expenses on the second screen](media/reponse.jpg) | ![Parlécran asks for permission before deleting a file](media/question.jpg) |

*The Parlécran windows are real. The desktop and the answers are samples.*

Every feature and setting: [docs/options.md](docs/options.md#english).

**What Parlécran adds to OpenSky:** the French interface and commands, Gemini's natural voice, “Look at screen 2”, opening installed apps by name, reports and memory. Desktop control, permission questions and the connections to each AI come from OpenSky.

### Where it works

| Device | Status |
| --- | --- |
| Windows 10 and 11 | **Tried on one real PC** with Gemini: opening sites, searching, playing a video, changing the language |
| Mac, macOS 13 or later | A version to try, with its own app. **Not tried on a real Mac yet.** See [the guide](docs/mac.md#parlécran-on-a-mac) |
| Linux | The automated tests pass. Not tried on a real desktop |
| Android, iPhone, iPad | No. See [why](docs/comment-ca-marche.md#what-about-phones) |

### Install on Windows

You need [Node.js](https://nodejs.org/) 22.13 or later.

1. At the top of this page, click **Code**, then **Download ZIP**.
2. Right-click the ZIP and choose **Extract all**. Don't start anything from inside the ZIP.
3. If OpenSky is open, quit it. Both use the same shortcut.
4. Double-click `Demarrer.cmd`. The first time, the download takes several minutes.
5. After that, use the **Parlecran** icon on your desktop.

The app starts in French. For English, open **Réglages > Langues** and click **English**. **Ctrl + Space** shows or hides the small bar at the top of the screen. Windows can show a warning, because the app isn't signed.

### Install on a Mac

Install [Node.js](https://nodejs.org/), download the ZIP, then follow [the Mac guide](docs/mac.md#parlécran-on-a-mac): six steps, then three permissions.

### Add Gemini

Each person uses **their own key**.

1. Open [Google AI Studio](https://aistudio.google.com/api-keys) and create an API key.
2. In Parlécran's welcome screen, choose **Use an API key** and paste it.
3. Choose the **Gemini 4 Live** model, the one that hears you and speaks to you.
4. Press **Ctrl + Space**, click the microphone and ask “What's on my screen?”

**Price.** The app is free. Google sets its own prices and free limits: see its [pricing page](https://ai.google.dev/gemini-api/docs/pricing). If billing is on, the time with the microphone open is charged, even in silence.

**In Europe.** [Google's terms](https://ai.google.dev/gemini-api/terms) ask for paid services when you make an app available to people in the European Economic Area, Switzerland or the United Kingdom. We have no certain answer for an app where each person brings their own key. Read the terms before any use that isn't personal.

### Do and don't

| Do | Don't |
| --- | --- |
| Ask for one thing at a time | Let the assistant act alone on a site you don't know |
| Leave the mouse and keyboard alone while it works. Otherwise it pauses | Open your bank, email or a password while the microphone is open with Gemini |
| Press **Stop** as soon as you've finished | Dictate a password or a card number |
| Read each question before you allow it | Set **Ask before** to **Never** |
| Set a spending limit with Google | Put your key in this repository, a message or a screenshot |
| Check a report before you use it | Take the AI's word for health, legal or money matters |

The risks and what to do about them are in [SECURITY.md](SECURITY.md#english).

### Which AI should you choose?

| What matters most | Suggested choice | Good to know |
| --- | --- | --- |
| The most natural conversation | **Gemini 4 Live** | Voice and screen go to Google while the microphone is open |
| Nothing sent to an AI company | **Your own AI**, on a PC or server | Slower, and you take turns to speak |
| A ChatGPT plan you already pay for | **ChatGPT** | Counts towards your plan |
| No account and no AI | Typed **quick commands** | Simple actions only |

With Parlécran, only **Gemini Live** has been tried on a real PC. Speed, price and data for each AI: [docs/comparaison.md](docs/comparaison.md#english). For a powerful PC or a server: [docs/serveur.md](docs/serveur.md#english).

### Measurements

| Measurement | Result | Where |
| --- | --- | --- |
| Automated tests | 1,889 passed, 0 failed, 10 skipped | Linux, version 0.1.14 |
| Simulated conversations of six requests | 233 of 240 finished, against 13 with 0.1.12 | Simulated PC and AI |
| Gemini 4 Live, from the end of the sentence to the first action | 1.31 s median, over 4 runs | Measured by OpenSky, on a Mac |
| One hour with 30 requests and 10 minutes of open microphone | about $1.03 | Estimated by OpenSky |

A simulation is not a success rate on your PC. Details and how to repeat the measurements: [docs/mesures.md](docs/mesures.md#english).

### Known limits

- The start can be slow. On the test PC it took up to about 3 minutes. The cause isn't known yet.
- The AI can't see two screens at the same time.
- Reports, memory and “Look at screen 2” only work with Gemini.
- “Open Claude” and full-length reports were corrected, and still have to be confirmed on a real PC.
- Speech recognition on the PC needs OpenSky installed on the same PC, or [a separate setup](docs/local.md#add-voice-with-whisper).
- The app isn't signed, and no specialist has audited its security.

### Take part

Tests on a Mac and corrections to the French are the most useful. See [CONTRIBUTING.md](CONTRIBUTING.md#english) and [the version history](CHANGELOG.md#english). Parlécran's code was written with the help of an AI. For the original project, go to [OpenSky](https://github.com/saadkamal/opensky).

---

*Google, YouTube et Gemini sont des marques de Google LLC. ChatGPT est une marque d'OpenAI. Claude est une marque d'Anthropic. Parlécran n'est lié à aucune de ces entreprises.*
*Google, YouTube and Gemini are trademarks of Google LLC. ChatGPT is a trademark of OpenAI. Claude is a trademark of Anthropic. Parlécran is not affiliated with any of them.*
