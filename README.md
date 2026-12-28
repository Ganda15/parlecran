<p align="center"><img src="assets/icon.png" width="96" alt=""></p>
<h1 align="center">Parlécran</h1>
<p align="center"><b>Parlez à votre ordinateur, en français.</b><br>Talk to your computer, in French, English and other languages.</p>
<p align="center"><a href="#français">Français</a> · <a href="#english">English</a></p>

---

## Français

Parlécran est un assistant pour Windows, avec une version pour Mac à essayer. Il vous écoute, voit votre écran, vous répond avec une voix naturelle et peut cliquer, écrire, faire défiler et ouvrir vos applications.

> **Version d'essai 0.1.22.** Parlécran est basé sur [OpenSky 0.9.18](https://github.com/saadkamal/opensky/tree/v0.9.18), de Saad Kamal et des contributeurs d'OpenSky, sous [licence MIT](LICENSE). Ce n'est pas une version officielle d'OpenSky, et son auteur n'en assure pas l'assistance.

**Aller à :** [Pourquoi](#pourquoi-parlécran-) · [OpenSky ou Parlécran](#opensky-ou-parlécran-) · [Ce que vous pouvez demander](#ce-que-vous-pouvez-demander) · [Installer](#installer-sur-windows) · [Gemini](#ajouter-gemini) · [À faire, à ne pas faire](#à-faire-et-à-ne-pas-faire) · [Choisir une IA](#quelle-ia-choisir-) · [Mesures](#les-mesures) · [Limites](#limites-connues)

[![Parlécran : je parle, il voit, il agit, il répond. Cliquez pour voir le film.](media/film-affiche.jpg)](media/parlecran-film.mp4)

*Le film, 1 min 46, avec le son. Bureau et réponses d'exemple, voix de synthèse. [Le texte et les crédits](media/film.md).*

### Pourquoi Parlécran ?

**[OpenSky](https://github.com/saadkamal/opensky) est la base.** Saad Kamal et ses contributeurs ont construit l'essentiel : voir l'écran, cliquer au bon endroit, demander la permission et se connecter à plusieurs IA, dont Gemini Live. Parlécran en est une version à part, avec un but précis : **parler naturellement à son ordinateur, dans sa langue.**

J'ai trois raisons de la publier séparément.

1. **La langue.** Les menus d'OpenSky existent en anglais, en coréen et en chinois. Son guide et ses commandes simples existent en français, mais pas ses menus, et j'ai trouvé peu d'assistants de ce type en français. Parlécran démarre en français. Ses menus existent aussi en anglais et en tamoul.
2. **La conversation.** Sur mon PC, OpenSky marchait avec ChatGPT, mais l'attente cassait le rythme. Avec Gemini Live, le micro reste ouvert et l'IA suit l'écran pendant que vous parlez : la conversation est devenue naturelle. Parlécran est donc réglé d'abord pour Gemini Live, et vous fait entendre sa voix.
3. **L'usage.** Je voulais un assistant qui explique ce qu'il voit, écrit une leçon ou un rapport, et range tout dans mon dossier de notes.

**La vitesse, sur le même test.** L'auteur d'OpenSky a posé les mêmes dix demandes, à la voix, à chaque IA :

| IA | Demandes réussies | Attente médiane |
| --- | ---: | ---: |
| **Gemini 4 Live** | 10 sur 10 | 1,26 s |
| ChatGPT, GPT-6.3 Astra Fast | 7 sur 10 | 2,94 s |

*Un seul essai par IA, sur une page de recette et sur un Mac. [Voir la mesure](https://github.com/saadkamal/opensky/blob/v0.9.18/demo/README.md). Il écrit aussi que, dans OpenSky, Gemini Live est [ce qui se rapproche le plus](docs/fast-voice.md) de Skydive, l'assistant d'OpenAI.*

**Et Skydive ?** Au 27 décembre 2026, dans l'Espace économique européen, en Suisse et au Royaume-Uni, Skydive demande une place Premium de ChatGPT Business. L'offre Pro ne l'inclut pas dans ces pays ([aide d'OpenAI](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows)). Jusqu'au 2 janvier 2027, une place Standard de ChatGPT Business donne aussi droit à une heure gratuite par semaine ([offre de fin d'année](https://help.openai.com/en/articles/20001753-skydive-holiday-promo)). Parlécran fonctionne avec votre propre clé ou avec une IA sur votre PC. Je n'ai comparé ni leur vitesse, ni leur qualité.

### OpenSky ou Parlécran ?

| | OpenSky 0.9.18 | Parlécran 0.1.22 |
| --- | --- | --- |
| Menus | Anglais, coréen, chinois, selon la langue du système | **Français** au départ, puis anglais, tamoul, coréen ou chinois, en un clic |
| Gemini Live | Une connexion parmi d'autres | **Le choix conseillé**, avec les rapports, la mémoire et « Regarde l'écran 2 » |
| Réponses | Écrites dans la barre | Écrites, et **dites avec la voix de Gemini** |
| Ouvrir une application par son nom | Une liste d'applications connues | **Celles qui sont installées**, sauf les terminaux et les outils système |
| Rapports et mémoire | Non | **Oui**, dans un dossier que vous choisissez |
| Installation | **Installateur signé**, mises à jour automatiques | ZIP et Node.js, sans signature ni mise à jour automatique |
| Voix et IA sur l'ordinateur | **Incluses** sur Mac et Windows | À installer à part |
| Essais | **Tests automatiques sur Mac, Windows et Linux** | Un vrai PC Windows, et des tests automatiques sur Linux |

- **Prenez Parlécran** pour des menus en français ou en tamoul, une vraie conversation avec Gemini Live, ou des leçons et des notes enregistrées.
- **Prenez OpenSky** pour une installation simple, votre abonnement ChatGPT ou une IA locale prête à l'emploi.

D'autres assistants utilisent aussi Gemini Live, comme [jarvis-fr](https://github.com/fredo-jarvis/jarvis-fr) en français ou [my-jarvis](https://github.com/prawinkumar2k/my-jarvis), qui parle tamoul. Leurs pages n'indiquent aucun lien avec OpenSky. Je ne les ai pas essayés.

### Ce que vous pouvez demander

| Vous dites | Ce qui se passe |
| --- | --- |
| « Ouvre YouTube », puis « Cherche de la musique relaxante », puis « Lance la première vidéo » | Il ouvre, écrit, clique et vérifie après chaque étape |
| « Qu'est-ce qu'il y a sur mon écran ? » | Il décrit ou explique ce qu'il voit |
| « Regarde l'écran 2 et explique ce tableau » | Il regarde un autre écran, un seul à la fois |
| « Écris CAC 40 dans Perplexity et envoie », puis « Et ses concurrents ? » | Il comprend que la suite parle du même sujet. Nouveau : [les demandes en plusieurs parties](docs/options.md#les-demandes-en-plusieurs-parties) |
| « Ouvre Perplexity » | Il ouvre une application installée. Les terminaux et les outils système sont exclus |
| « Ouvre Google », « Ouvre youtube.com » | Le site s'ouvre directement dans votre navigateur, sans rien taper |
| « Écris-moi une leçon sur les abeilles » | Il enregistre un fichier dans votre dossier, par exemple un coffre Obsidian |
| « Retiens que je préfère les réponses courtes » | Il ajoute une ligne à `Memory.md`, que vous pouvez modifier |
| « Descends un peu », « Nouvel onglet » | Commandes rapides. Tapées, elles marchent sans IA |

| Il explique ce qu'il voit | Il demande avant de supprimer |
| --- | --- |
| ![Parlécran explique un tableau de dépenses sur le deuxième écran](media/reponse.jpg) | ![Parlécran demande la permission avant de supprimer un fichier](media/question.jpg) |

*Les fenêtres de Parlécran sont les vraies. Le bureau et les réponses sont des exemples.*

Toutes les possibilités et tous les réglages : [docs/options.md](docs/options.md).

### Où ça marche ?

| Appareil | État |
| --- | --- |
| Windows 10 et 11 | **Essayé sur un vrai PC**, un seul, avec Gemini : ouvrir des sites, chercher, lancer une vidéo, changer de langue |
| Mac, macOS 13 ou plus | Version à essayer, avec sa propre application. **Pas encore essayée sur un vrai Mac.** Voir [le guide](docs/mac.md) |
| Linux | Les tests automatiques passent. **Pas essayé sur un vrai bureau.** Voir [le guide](docs/linux.md) |
| Android, iPhone, iPad | Non. Voir [pourquoi](docs/comment-ca-marche.md#et-sur-un-téléphone-) |

### Quel fichier ouvrir ?

| Votre ordinateur | Fichier | Comment |
| --- | --- | --- |
| **Windows** | `Demarrer-Windows.cmd` | Double-clic, après avoir débloqué le ZIP. [Les étapes](#installer-sur-windows) |
| **Mac** | `Demarrer-Mac.command` | Avec Terminal. [Les étapes](docs/mac.md) |
| **Linux** | `Demarrer-Linux.sh` | Dans un terminal : `bash Demarrer-Linux.sh`. [Les étapes](docs/linux.md) |

**IA chez vous ou Gemini : c'est le même fichier.** Vous choisissez l'IA ensuite, dans l'application, et vous pouvez en changer. [Le guide pour choisir](docs/gemini-ou-local.md).

### Installer sur Windows

**Avant de commencer :** installez [Node.js](https://nodejs.org/) 22.13 ou plus. C'est un programme gratuit dont Parlécran a besoin.

**[Télécharger Parlécran (ZIP)](https://github.com/Ganda15/parlecran/archive/refs/heads/main.zip)**, ou bouton vert **Code** en haut de cette page, puis **Download ZIP**.

1. **Débloquez le ZIP avant de l'ouvrir.** Dans vos Téléchargements, faites un clic droit sur `parlecran-main.zip`, puis **Propriétés**. En bas, cochez **Débloquer**, puis cliquez sur **OK**. Si cette case n'est pas là, passez à la suite.
2. Faites un clic droit sur le même ZIP, puis **Extraire tout**. Ne lancez rien depuis l'intérieur du ZIP.
3. Si OpenSky est ouvert, quittez-le : les deux utilisent le même raccourci.
4. Ouvrez le dossier `parlecran-main`, puis celui du même nom à l'intérieur. Double-cliquez sur `Demarrer-Windows.cmd`. Windows peut l'afficher sous le nom **Demarrer-Windows**, sans `.cmd`.
5. La première fois, il télécharge ce qu'il lui faut dans ce dossier, qui occupe ensuite environ 400 Mo. Comptez plusieurs minutes et laissez la fenêtre noire ouverte. Elle se ferme quand Parlécran est prêt.
6. Ensuite, utilisez l'icône **Parlecran** du bureau. Gardez le dossier : l'icône ouvre l'application qui s'y trouve.

**Rien ne s'ouvre ?** Le ZIP a sans doute été extrait avant d'être débloqué. Supprimez le dossier extrait, puis reprenez à l'étape 1. Windows marque les fichiers venus d'internet, et sa protection Smart App Control refuse alors d'ouvrir `Demarrer-Windows.cmd`. Débloquez seulement un fichier qui vient de cette page, et laissez la protection de Windows activée.

**Avec Git, sans ZIP.** Si vous utilisez déjà [Git](https://git-scm.com/), collez ces trois lignes dans PowerShell. Il n'y a rien à débloquer.

```powershell
git clone https://github.com/Ganda15/parlecran.git
cd parlecran
.\Demarrer-Windows.cmd
```

**Ctrl + Espace** affiche ou masque la petite barre, en haut de l'écran. Windows peut afficher un avertissement, car l'application n'est pas signée.

### Installer sur Mac

Installez [Node.js](https://nodejs.org/), téléchargez le ZIP, puis suivez [le guide Mac](docs/mac.md) : six étapes, puis trois autorisations.

### Installer sur Linux

Installez [Node.js](https://nodejs.org/), téléchargez le ZIP, puis suivez [le guide Linux](docs/linux.md).

### Ajouter Gemini

Chaque personne utilise **sa propre clé**.

1. Ouvrez [Google AI Studio](https://aistudio.google.com/api-keys) et créez une clé API. [Le pas à pas, avec une limite de dépense](docs/gemini-ou-local.md#obtenir-une-clé-gemini).
2. Dans l'écran d'accueil de Parlécran, choisissez **Utiliser une clé API** et collez-la.
3. Choisissez le modèle **Gemini 4 Live**, celui qui vous entend et vous parle.
4. Appuyez sur **Ctrl + Espace**, cliquez sur le micro et demandez : « Qu'est-ce qu'il y a sur mon écran ? »

**Prix.** L'application est gratuite. Google fixe ses propres prix et ses limites gratuites : voir sa [page de prix](https://ai.google.dev/gemini-api/docs/pricing). Si la facturation est activée, le temps où le micro est ouvert est payant, même en silence.

**Les règles de Google.** Avant d'utiliser Gemini, lisez [ses conditions](https://ai.google.dev/gemini-api/terms). En résumé, au 27 décembre 2026 :

- **Âge :** il faut avoir 18 ans ou plus.
- **Usage :** Google destine l'API Gemini aux développeurs, pour un usage professionnel, et non au grand public.
- **Europe :** une application proposée dans l'Espace économique européen, en Suisse ou au Royaume-Uni doit passer par les services payants. Utilisez une clé avec la facturation activée.
- **Données :** Google peut les garder un moment dans tout pays où il a des installations, donc aussi hors de l'Union européenne.

Nous n'avons pas trouvé de réponse officielle pour une application gratuite où chacun apporte sa clé. En cas de doute, choisissez [une IA chez vous](docs/gemini-ou-local.md#tout-garder-chez-vous) : ces règles ne la concernent pas.

### À faire et à ne pas faire

| À faire | À ne pas faire |
| --- | --- |
| Demander une chose à la fois | Laisser l'assistant agir seul sur un site inconnu |
| Attendre qu'il ait fini avant de cliquer ou de taper. Sinon, il peut se mettre en pause | Ouvrir votre banque, vos e-mails ou un mot de passe quand le micro est ouvert avec Gemini |
| Appuyer sur **Stop** dès que vous avez fini | Dicter un mot de passe ou un numéro de carte |
| Lire chaque question avant d'autoriser | Régler **Demander avant** sur **Jamais** |
| Fixer une limite de dépense chez Google | Mettre votre clé dans ce dépôt, un message ou une capture d'écran |
| Vérifier un rapport avant de l'utiliser | Croire l'IA sur parole pour la santé, le droit ou l'argent |

Les risques et les solutions sont dans [SECURITY.md](SECURITY.md).

### Quelle IA choisir ?

**Peur d'envoyer votre écran sur Internet ?** Lisez [Gemini Live, ou tout chez vous ?](docs/gemini-ou-local.md) : la clé, les modèles gratuits, et pourquoi l'IA locale est plus lente.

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
| Tests automatiques | 1 969 réussis, 0 échec, 10 ignorés | Linux, version 0.1.22 |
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

Tout le monde peut proposer un changement : faites votre copie, créez une branche, puis envoyez une *pull request*. Personne n'écrit directement dans `main`. Chaque proposition est relue avant d'être acceptée. Les étapes sont dans [CONTRIBUTING.md](CONTRIBUTING.md).

Les essais sur Mac et les corrections de français sont les plus utiles. Voir aussi [le journal des versions](CHANGELOG.md). Le code de Parlécran a été écrit avec l'aide d'une IA. Pour le projet d'origine, adressez-vous à [OpenSky](https://github.com/saadkamal/opensky).

---

## English

Parlécran is an assistant for Windows, with a Mac version to try. It listens, sees your screen, answers with a natural voice, and can click, type, scroll and open your apps. The name joins *parle* (speak) and *écran* (screen).

> **Trial version 0.1.22.** Parlécran is based on [OpenSky 0.9.18](https://github.com/saadkamal/opensky/tree/v0.9.18) by Saad Kamal and the OpenSky contributors, under the [MIT license](LICENSE). It is not an official OpenSky version, and its author doesn't support it.

**Go to:** [Why](#why-parlécran) · [OpenSky or Parlécran](#opensky-or-parlécran) · [What you can ask](#what-you-can-ask) · [Install](#install-on-windows) · [Gemini](#add-gemini) · [Do and don't](#do-and-dont) · [Choose an AI](#which-ai-should-you-choose) · [Measurements](#measurements) · [Limits](#known-limits)

[![Parlécran: I talk, it sees, it acts, it answers. Click to watch the film.](media/film-affiche.jpg)](media/parlecran-film.mp4)

*The film, 1 min 46, with sound, in French with English captions. Sample desktop and answers, synthetic voices. [The words and credits](media/film.md#the-introduction-film).*

### Why Parlécran?

**[OpenSky](https://github.com/saadkamal/opensky) is the base.** Saad Kamal and the contributors built the core: seeing the screen, clicking in the right place, asking for permission, and connecting to several AIs, including Gemini Live. Parlécran is a separate version with one goal: **talking naturally to your computer, in your own language.**

I have three reasons to publish it separately.

1. **The language.** OpenSky's menus exist in English, Korean and Chinese. Its guide and simple commands exist in French, but its menus don't, and I found few assistants of this kind in French. Parlécran starts in French. Its menus also exist in English and Tamil.
2. **The conversation.** On my PC, OpenSky worked with ChatGPT, but the wait broke the rhythm. With Gemini Live, the microphone stays open and the AI follows the screen while you talk: the conversation became natural. So Parlécran is set up for Gemini Live first, and lets you hear its voice.
3. **The use.** I wanted an assistant that explains what it sees, writes a lesson or a report, and keeps everything in my notes folder.

**Speed, on the same test.** OpenSky's author gave each AI the same ten spoken requests:

| AI | Correct requests | Median wait |
| --- | ---: | ---: |
| **Gemini 4 Live** | 10 of 10 | 1.26 s |
| ChatGPT, GPT-6.3 Astra Fast | 7 of 10 | 2.94 s |

*One run per AI, on one recipe page and one Mac. [See the measurement](https://github.com/saadkamal/opensky/blob/v0.9.18/demo/README.md). OpenSky's author also writes that, in OpenSky, Gemini Live [comes closest](docs/fast-voice.md) to Skydive, OpenAI's assistant.*

**What about Skydive?** As of December 27, 2026, in the European Economic Area, Switzerland and the United Kingdom, Skydive needs a Premium seat in ChatGPT Business. The Pro plan doesn't include it in these countries ([OpenAI help](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows)). Until January 2, 2027, a Standard seat in ChatGPT Business also gets one free hour a week ([holiday offer](https://help.openai.com/en/articles/20001753-skydive-holiday-promo)). Parlécran works with your own key or with an AI on your PC. I haven't compared their speed or their quality.

### OpenSky or Parlécran?

| | OpenSky 0.9.18 | Parlécran 0.1.22 |
| --- | --- | --- |
| Menus | English, Korean, Chinese, following the system language | **French** at first, then English, Tamil, Korean or Chinese in one click |
| Gemini Live | One connection among others | **The suggested choice**, with reports, memory and “Look at screen 2” |
| Answers | Written in the bar | Written, and **spoken with Gemini's voice** |
| Opening an app by name | A list of known apps | **The ones that are installed**, except terminals and system tools |
| Reports and memory | No | **Yes**, in a folder you choose |
| Installation | **Signed installer**, automatic updates | ZIP and Node.js, no signature and no automatic updates |
| Voice and AI on the computer | **Included** on Mac and Windows | To be installed separately |
| Testing | **Automated tests on Mac, Windows and Linux** | One real Windows PC, and automated tests on Linux |

- **Take Parlécran** for menus in French or Tamil, a real conversation with Gemini Live, or saved lessons and notes.
- **Take OpenSky** for a simple installation, your ChatGPT plan, or a local AI that is ready to use.

Other assistants use Gemini Live too, such as [jarvis-fr](https://github.com/fredo-jarvis/jarvis-fr) in French or [my-jarvis](https://github.com/prawinkumar2k/my-jarvis), which speaks Tamil. Their pages mention no link with OpenSky. I haven't tried them.

### What you can ask

| You say | What happens |
| --- | --- |
| “Open YouTube”, then “Search for relaxing music”, then “Play the first video” | It opens, types, clicks and checks after each step |
| “What's on my screen?” | It describes or explains what it sees |
| “Look at screen 2 and explain this table” | It looks at another screen, one at a time |
| “Write CAC 40 in Perplexity and send it”, then “And its competitors?” | It understands that the second request is about the same subject. New: [requests with several parts](docs/options.md#requests-with-several-parts) |
| “Open Perplexity” | It opens an installed app. Terminals and system tools are excluded |
| “Open Google”, “Open youtube.com” | The site opens directly in your browser, without typing anything |
| “Write me a lesson about bees” | It saves a file in your folder, for example an Obsidian vault |
| “Remember that I prefer short answers” | It adds a line to `Memory.md`, which you can edit |
| “Scroll down”, “New tab” | Quick commands. When typed, they work without an AI |

| It explains what it sees | It asks before it deletes |
| --- | --- |
| ![Parlécran explains a table of expenses on the second screen](media/reponse.jpg) | ![Parlécran asks for permission before deleting a file](media/question.jpg) |

*The Parlécran windows are real. The desktop and the answers are samples.*

Every feature and setting: [docs/options.md](docs/options.md#english).

### Where it works

| Device | Status |
| --- | --- |
| Windows 10 and 11 | **Tried on one real PC** with Gemini: opening sites, searching, playing a video, changing the language |
| Mac, macOS 13 or later | A version to try, with its own app. **Not tried on a real Mac yet.** See [the guide](docs/mac.md#parlécran-on-a-mac) |
| Linux | The automated tests pass. **Not tried on a real desktop.** See [the guide](docs/linux.md#parlécran-on-linux) |
| Android, iPhone, iPad | No. See [why](docs/comment-ca-marche.md#what-about-phones) |

### Which file do I open?

| Your computer | File | How |
| --- | --- | --- |
| **Windows** | `Demarrer-Windows.cmd` | Double-click, after you unblock the ZIP. [The steps](#install-on-windows) |
| **Mac** | `Demarrer-Mac.command` | With Terminal. [The steps](docs/mac.md#parlécran-on-a-mac) |
| **Linux** | `Demarrer-Linux.sh` | In a terminal: `bash Demarrer-Linux.sh`. [The steps](docs/linux.md#parlécran-on-linux) |

“Demarrer” is French for “start”. **An AI at home or Gemini: it's the same file.** You choose the AI afterwards, in the app, and you can change it. [The guide to choosing](docs/gemini-ou-local.md#gemini-live-or-everything-at-home).

### Install on Windows

**Before you start:** install [Node.js](https://nodejs.org/) 22.13 or later. It's a free program that Parlécran needs.

**[Download Parlécran (ZIP)](https://github.com/Ganda15/parlecran/archive/refs/heads/main.zip)**, or use the green **Code** button at the top of this page, then **Download ZIP**.

1. **Unblock the ZIP before you open it.** In your Downloads, right-click `parlecran-main.zip` and choose **Properties**. At the bottom, tick **Unblock**, then click **OK**. If this box isn't there, go to the next step.
2. Right-click the same ZIP and choose **Extract all**. Don't start anything from inside the ZIP.
3. If OpenSky is open, quit it. Both use the same shortcut.
4. Open the folder `parlecran-main`, then the one with the same name inside it. Double-click `Demarrer-Windows.cmd`. Windows can show it as **Demarrer-Windows**, without `.cmd`.
5. The first time, it downloads what it needs into this folder, which then takes up about 400 MB. Allow several minutes and keep the black window open. It closes when Parlécran is ready.
6. After that, use the **Parlecran** icon on your desktop. Keep the folder: the icon opens the app inside it.

**Nothing opens?** The ZIP was probably extracted before it was unblocked. Delete the extracted folder, then start again at step 1. Windows marks files that come from the internet, and its Smart App Control protection then refuses to open `Demarrer-Windows.cmd`. Only unblock a file that comes from this page, and leave the Windows protection on.

**With Git, without a ZIP.** If you already use [Git](https://git-scm.com/), paste these three lines into PowerShell. There is nothing to unblock.

```powershell
git clone https://github.com/Ganda15/parlecran.git
cd parlecran
.\Demarrer-Windows.cmd
```

The app starts in French. For English, open **Réglages > Langues** and click **English**. **Ctrl + Space** shows or hides the small bar at the top of the screen. Windows can show a warning, because the app isn't signed.

### Install on a Mac

Install [Node.js](https://nodejs.org/), download the ZIP, then follow [the Mac guide](docs/mac.md#parlécran-on-a-mac): six steps, then three permissions.

### Install on Linux

Install [Node.js](https://nodejs.org/), download the ZIP, then follow [the Linux guide](docs/linux.md#parlécran-on-linux).

### Add Gemini

Each person uses **their own key**.

1. Open [Google AI Studio](https://aistudio.google.com/api-keys) and create an API key. [Step by step, with a spending limit](docs/gemini-ou-local.md#get-a-gemini-key).
2. In Parlécran's welcome screen, choose **Use an API key** and paste it.
3. Choose the **Gemini 4 Live** model, the one that hears you and speaks to you.
4. Press **Ctrl + Space**, click the microphone and ask “What's on my screen?”

**Price.** The app is free. Google sets its own prices and free limits: see its [pricing page](https://ai.google.dev/gemini-api/docs/pricing). If billing is on, the time with the microphone open is charged, even in silence.

**Google's rules.** Before you use Gemini, read [its terms](https://ai.google.dev/gemini-api/terms). In short, as of December 27, 2026:

- **Age:** you must be 18 or over.
- **Use:** Google intends the Gemini API for developers, for professional or business purposes, not for consumers.
- **Europe:** an app offered in the European Economic Area, Switzerland or the United Kingdom must use the paid services. Use a key with billing turned on.
- **Data:** Google may keep it for a time in any country where it has facilities, so also outside the European Union.

We found no official answer for a free app where each person brings their own key. If in doubt, choose [an AI at home](docs/gemini-ou-local.md#keep-everything-at-home): these rules don't apply to it.

### Do and don't

| Do | Don't |
| --- | --- |
| Ask for one thing at a time | Let the assistant act alone on a site you don't know |
| Wait until it has finished before you click or type. Otherwise it can pause | Open your bank, email or a password while the microphone is open with Gemini |
| Press **Stop** as soon as you've finished | Dictate a password or a card number |
| Read each question before you allow it | Set **Ask before** to **Never** |
| Set a spending limit with Google | Put your key in this repository, a message or a screenshot |
| Check a report before you use it | Take the AI's word for health, legal or money matters |

The risks and what to do about them are in [SECURITY.md](SECURITY.md#english).

### Which AI should you choose?

**Afraid of sending your screen over the internet?** Read [Gemini Live, or everything at home?](docs/gemini-ou-local.md#gemini-live-or-everything-at-home): the key, the free models, and why local AI is slower.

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
| Automated tests | 1,969 passed, 0 failed, 10 skipped | Linux, version 0.1.22 |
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

Anyone can propose a change: make your copy, create a branch, then send a pull request. Nobody writes directly to `main`. Every proposal is read before it is accepted. The steps are in [CONTRIBUTING.md](CONTRIBUTING.md#english).

Tests on a Mac and corrections to the French are the most useful. See also [the version history](CHANGELOG.md#english). Parlécran's code was written with the help of an AI. For the original project, go to [OpenSky](https://github.com/saadkamal/opensky).

---

*Google, YouTube et Gemini sont des marques de Google LLC. ChatGPT est une marque d'OpenAI. Claude est une marque d'Anthropic. Parlécran n'est lié à aucune de ces entreprises.*
*Google, YouTube and Gemini are trademarks of Google LLC. ChatGPT is a trademark of OpenAI. Claude is a trademark of Anthropic. Parlécran is not affiliated with any of them.*
