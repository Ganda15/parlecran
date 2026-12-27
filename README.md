# Parlécran

**Parlez à votre ordinateur, en français.** Parlécran vous écoute, voit votre écran, vous répond avec une voix naturelle et peut cliquer, écrire, faire défiler et ouvrir vos applications.

[English version](README.en.md) · [Comment ça marche](docs/comment-ca-marche.md) · [Sécurité](SECURITE.md) · [Utiliser son propre serveur](docs/serveur.md)

> **Version d'essai 0.1.2.** Parlécran est basé sur [OpenSky 0.9.18](https://github.com/saadkamal/opensky/tree/v0.9.18), de Saad Kamal et des contributeurs d'OpenSky, sous [licence MIT](LICENSE). Ce n'est pas une version officielle d'OpenSky, et son auteur n'en assure pas l'assistance.

## Ce que Parlécran ajoute

| Fonction | Exemple |
| --- | --- |
| Interface en français | Se change dans **Réglages > Plus > Langue de l'application** : français, anglais, tamoul, coréen, chinois |
| Commandes françaises immédiates, sans IA | « Ouvre Chrome », « Descends un peu », « Nouvel onglet » |
| Voix naturelle de Gemini | Cinq voix dans **Réglages > Voix** |
| Plusieurs écrans | « Regarde l'écran 2 ». L'IA voit un écran à la fois |
| Toutes vos applications | « Ouvre Perplexity ». Les terminaux et les outils système sont exclus |
| Rapports et leçons | « Écris un rapport sur… » crée un fichier Markdown, par exemple dans un coffre Obsidian |
| Mémoire | « Retiens que… » ajoute une ligne à `Memory.md`, que vous pouvez modifier |

Le contrôle du bureau, les demandes d'autorisation et la connexion aux différentes IA viennent d'OpenSky.

## Où ça marche ?

| Appareil | État |
| --- | --- |
| Windows 10 et 11 | La version 0.1.0 démarre sur un vrai PC. Les corrections de la 0.1.1 et de la 0.1.2 restent à essayer |
| Mac | Prévu par OpenSky, avec un démarreur ajouté ici. **Pas encore essayé sur un vrai Mac** |
| Linux | Les tests automatiques passent. Pas essayé sur un vrai bureau |
| Android, iPhone, iPad | Non. Voir [pourquoi](docs/comment-ca-marche.md#et-sur-un-téléphone-) |

## Installer sur Windows

Il faut [Node.js](https://nodejs.org/) 22.13 ou plus.

1. Sur cette page, cliquez sur **Code > Download ZIP**.
2. Faites un clic droit sur le ZIP, puis **Extraire tout**. Ne lancez rien depuis l'intérieur du ZIP.
3. Si OpenSky est ouvert, quittez-le : les deux utilisent le même raccourci.
4. Double-cliquez sur `Demarrer.cmd`. La première fois, comptez plusieurs minutes de téléchargement.
5. Ensuite, utilisez l'icône **Parlecran** du bureau.

**Ctrl + Espace** affiche ou masque la petite barre, en haut de l'écran. Windows peut afficher un avertissement, car l'application n'est pas signée.

## Installer sur Mac (à essayer)

1. Installez Node.js, téléchargez le ZIP et ouvrez-le.
2. Faites un clic droit sur `Demarrer.command`, puis **Ouvrir**. Si macOS le bloque, autorisez-le dans **Réglages Système > Confidentialité et sécurité**.
3. macOS demande l'accès au micro, à l'écran et à l'accessibilité. Dans ces listes, l'application peut s'appeler **Electron**.

Sur Mac, la voix fonctionne avec Gemini Live. La reconnaissance vocale locale demande une installation à part, décrite dans [docs/local.md](docs/local.md#add-voice-with-whisper).

## Ajouter Gemini

Chacun utilise **sa propre clé**. Ne la mettez jamais dans ce dépôt, un message ou une capture d'écran.

1. Ouvrez [Google AI Studio](https://aistudio.google.com/api-keys) et créez une clé API.
2. Dans l'écran d'accueil de Parlécran, choisissez **Utiliser une clé API** et collez-la.
3. Choisissez le modèle Gemini **Live**, celui qui vous entend et vous parle.
4. Appuyez sur **Ctrl + Espace**, cliquez sur le micro et demandez : « Qu'est-ce qu'il y a sur mon écran ? »

**Prix.** Google fixe les prix et les limites gratuites : voir sa [page de prix](https://ai.google.dev/gemini-api/docs/pricing). Si la facturation est activée, le temps où le micro est ouvert est payant, même en silence. Appuyez sur **Stop** quand vous avez fini.

**En Europe.** Les [conditions de Google](https://ai.google.dev/gemini-api/terms) demandent d'utiliser les services payants quand on met une application à disposition de personnes de l'Espace économique européen, de Suisse ou du Royaume-Uni. Nous n'avons pas de réponse certaine pour une application où chacun apporte sa clé. Lisez ces conditions avant un usage autre que personnel.

## Vos données

Avec Gemini Live, **votre voix et votre écran partent chez Google** tant que le micro est ouvert. Pour que rien ne parte chez une entreprise d'IA, utilisez une [IA sur votre PC ou votre serveur](docs/serveur.md). Les risques et les solutions sont dans [SECURITE.md](SECURITE.md).

## Limites connues

- « Ouvre Claude » et les rapports complets ont été corrigés. Ces corrections passent les tests automatiques et restent à confirmer sur un vrai PC.
- L'IA ne voit pas deux écrans en même temps. Pour écrire sur un autre écran, cliquez d'abord sur sa fenêtre.
- Les rapports et la mémoire marchent seulement avec Gemini.
- La traduction française vient d'être écrite. Les corrections sont bienvenues.
- Certaines commandes avancées, comme `learn workflow`, se tapent encore en anglais.

## Participer

Voir [CONTRIBUTING.md](CONTRIBUTING.md). Pour le projet d'origine, adressez-vous à [OpenSky](https://github.com/saadkamal/opensky).

*Google et Gemini sont des marques de Google LLC. ChatGPT est une marque d'OpenAI. Claude est une marque d'Anthropic. Parlécran n'est lié à aucune de ces entreprises.*
