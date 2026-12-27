# Participer

Merci de votre aide. Les corrections de français, les essais sur Windows et sur Mac et les rapports de problème sont les plus utiles.

## Signaler un problème

Indiquez votre système, la version de Parlécran, l'IA utilisée, les étapes et le message affiché. Ne joignez jamais une clé, une capture privée ou un enregistrement. Pour une faille de sécurité, suivez [SECURITE.md](SECURITE.md).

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

Les textes sont dans `app/i18n.js`. La clé est le texte anglais. Gardez le mot `Opensky` dans les traductions : l'application le remplace par son propre nom. Un test vérifie qu'aucun texte ne manque.
