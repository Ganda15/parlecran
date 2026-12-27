[← Parlécran](README.md) · [Français](#participer) · [English](#english)

# Participer

Merci de votre aide. Les essais sur Mac et sur d'autres PC Windows, les corrections de français et les rapports de problème sont les plus utiles.

## Signaler un problème

Indiquez votre système, la version de Parlécran, l'IA utilisée, les étapes et le message affiché. Ne joignez jamais une clé, une capture privée ou un enregistrement. Pour une faille de sécurité, suivez [SECURITY.md](SECURITY.md).

## Comment ça marche

Tout le monde peut proposer un changement. Personne n'écrit directement dans `main`, la version officielle, pas même le responsable du projet.

```text
Votre copie  >  votre branche  >  pull request  >  tests et relecture  >  main
```

- **Votre copie** (*fork*) : le projet dans votre compte GitHub. Vous y faites ce que vous voulez, sans demander de droit.
- **Votre branche** : l'endroit où vous préparez un changement.
- **Pull request** : votre proposition. Le responsable la relit, pose des questions, puis l'accepte ou explique son refus.

Pour une grande idée, ouvrez d'abord [un message](https://github.com/Ganda15/parlecran/issues/new/choose). Vous saurez si elle convient avant d'y passer du temps.

## Corriger un texte, sans rien installer

1. Ouvrez le fichier sur GitHub et cliquez sur le crayon.
2. GitHub propose de créer votre copie. Acceptez.
3. Corrigez, puis cliquez sur **Commit changes** et **Propose changes**.
4. Cliquez sur **Create pull request**.

## Modifier le code

Il faut [Git](https://git-scm.com/downloads) et [Node.js 24](https://nodejs.org/).

1. [Créez votre copie](https://github.com/Ganda15/parlecran/fork), puis téléchargez-la. Remplacez `VOTRE-COMPTE` :

```sh
git clone https://github.com/VOTRE-COMPTE/parlecran.git
cd parlecran
```

2. Créez une branche. Traitez un seul sujet à la fois. Commencez son nom par `correction/`, `ajout/`, `langue/` ou `doc/` :

```sh
git switch -c correction/bouton-stop
```

3. Pour un bug, ajoutez d'abord un test qui échoue. Faites ensuite le changement.
4. Lancez les vérifications :

```sh
npm ci --ignore-scripts
npm run check
npm run smoke
```

5. Relisez chaque ligne, même si une IA vous a aidé. Enregistrez votre travail, puis envoyez votre branche vers votre copie :

```sh
git push -u origin correction/bouton-stop
```

6. Ouvrez votre copie sur GitHub et cliquez sur **Compare & pull request**. Remplissez le modèle.

Les règles de sécurité à respecter sont dans [AGENTS.md](AGENTS.md).

## Après l'envoi

- Les tests automatiques peuvent attendre l'accord du responsable avant de démarrer.
- Pour corriger votre proposition, envoyez la suite sur la même branche. La pull request se met à jour.
- Une proposition acceptée devient une seule entrée dans `main`, à votre nom.
- Votre contribution est publiée sous la [licence MIT](LICENSE) du projet. N'envoyez que ce que vous avez le droit de partager.
- Restez courtois. Critiquez le travail, jamais la personne.

## Corriger ou ajouter une langue

Les documents de ce dépôt s'écrivent en français, puis en anglais, dans le même fichier. Les textes de l'application sont dans `app/i18n.js`. La clé est le texte anglais. Gardez le mot `Opensky` dans les traductions : l'application le remplace par son propre nom. Un test vérifie qu'aucun texte ne manque.

---

# English

Thank you for your help. Tests on a Mac and on other Windows PCs, corrections to the French and problem reports are the most useful.

## Report a problem

Give your system, the version of Parlécran, the AI you use, the steps and the message you see. Never attach a key, a private screenshot or a recording. For a security problem, follow [SECURITY.md](SECURITY.md#report-a-problem).

## How it works

Anyone can propose a change. Nobody writes directly to `main`, the official version, not even the maintainer.

```text
Your copy  >  your branch  >  pull request  >  tests and review  >  main
```

- **Your copy** (*fork*): the project in your GitHub account. Do what you want there, without asking for access.
- **Your branch**: the place where you prepare one change.
- **Pull request**: your proposal. The maintainer reads it, asks questions, then accepts it or explains why not.

For a large idea, first open [a message](https://github.com/Ganda15/parlecran/issues/new/choose). You will know if it fits before you spend time on it.

## Correct a text, with nothing to install

1. Open the file on GitHub and click the pencil.
2. GitHub offers to create your copy. Accept.
3. Make the correction, then click **Commit changes** and **Propose changes**.
4. Click **Create pull request**.

## Change the code

You need [Git](https://git-scm.com/downloads) and [Node.js 24](https://nodejs.org/).

1. [Create your copy](https://github.com/Ganda15/parlecran/fork), then download it. Replace `YOUR-ACCOUNT`:

```sh
git clone https://github.com/YOUR-ACCOUNT/parlecran.git
cd parlecran
```

2. Create a branch. Deal with one subject at a time. Start its name with `correction/`, `ajout/` (addition), `langue/` (language) or `doc/`:

```sh
git switch -c correction/stop-button
```

3. For a bug, first add a test that fails. Then make the change.
4. Run the checks:

```sh
npm ci --ignore-scripts
npm run check
npm run smoke
```

5. Read every line, even if an AI helped you. Commit your work, then send your branch to your copy:

```sh
git push -u origin correction/stop-button
```

6. Open your copy on GitHub and click **Compare & pull request**. Fill in the template.

The safety rules to follow are in [AGENTS.md](AGENTS.md).

## After you send it

- The automatic tests may wait for the maintainer's approval before they start.
- To correct your proposal, send more work to the same branch. The pull request updates itself.
- An accepted proposal becomes one entry in `main`, in your name.
- Your contribution is published under the project's [MIT license](LICENSE). Send only what you have the right to share.
- Be courteous. Criticize the work, never the person.

## Correct or add a language

The documents in this repository are written in French, then in English, in the same file. The texts of the app are in `app/i18n.js`. The key is the English text. Keep the word `Opensky` in translations: the app replaces it with its own name. A test checks that no text is missing.
