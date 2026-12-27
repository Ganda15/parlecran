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

Les autres pages de ce dossier `docs`, en anglais, viennent d'OpenSky 0.9.18. Certains de leurs liens mènent à des pages du projet d'origine qui ne sont pas ici.

## Et sur un téléphone ?

**Parlécran ne marche pas sur Android, iPhone ou iPad.** Il est construit pour contrôler un ordinateur.

- **Android** permet à une application d'agir sur l'écran avec l'autorisation d'accessibilité, mais il faudrait écrire une autre application.
- **iPhone et iPad** ne permettent pas à une application d'en contrôler une autre.

Une application Android simple, pour parler à l'IA et lui montrer une photo, serait un projet séparé.
