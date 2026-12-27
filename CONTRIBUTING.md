[← Parlécran](README.md) · [Français](#participer) · [English](#english)

# Participer

Merci de votre aide. Les essais sur Mac et sur d'autres PC Windows, les corrections de français et les rapports de problème sont les plus utiles.

## Signaler un problème

Indiquez votre système, la version de Parlécran, l'IA utilisée, les étapes et le message affiché. Ne joignez jamais une clé, une capture privée ou un enregistrement. Pour une faille de sécurité, suivez [SECURITY.md](SECURITY.md).

## Modifier le code

1. Créez une branche. Traitez un seul problème à la fois.
2. Pour un bug, ajoutez d'abord un test qui échoue.
3. Lancez les vérifications :

```sh
npm ci --ignore-scripts
npm run check
npm run smoke
```

4. Relisez chaque ligne avant de l'envoyer, même si une IA vous a aidé.

Les règles de sécurité à respecter sont dans [AGENTS.md](AGENTS.md).

## Corriger ou ajouter une langue

Les documents de ce dépôt s'écrivent en français, puis en anglais, dans le même fichier. Les textes de l'application sont dans `app/i18n.js`. La clé est le texte anglais. Gardez le mot `Opensky` dans les traductions : l'application le remplace par son propre nom. Un test vérifie qu'aucun texte ne manque.

---

# English

Thank you for your help. Tests on a Mac and on other Windows PCs, corrections to the French and problem reports are the most useful.

## Report a problem

Give your system, the version of Parlécran, the AI you use, the steps and the message you see. Never attach a key, a private screenshot or a recording. For a security problem, follow [SECURITY.md](SECURITY.md#report-a-problem).

## Change the code

1. Create a branch. Deal with one problem at a time.
2. For a bug, first add a test that fails.
3. Run the checks:

```sh
npm ci --ignore-scripts
npm run check
npm run smoke
```

4. Read every line before you send it, even if an AI helped you.

The safety rules to follow are in [AGENTS.md](AGENTS.md).

## Correct or add a language

The documents in this repository are written in French, then in English, in the same file. The texts of the app are in `app/i18n.js`. The key is the English text. Keep the word `Opensky` in translations: the app replaces it with its own name. A test checks that no text is missing.
