# Sécurité et données personnelles

Parlécran voit votre écran et peut cliquer à votre place. Aucun réglage ne supprime tous les risques. Voici les principaux, ce que l'application fait déjà et ce que vous pouvez faire.

## Risques et solutions

| Risque | Ce que l'application fait | Ce que vous faites |
| --- | --- | --- |
| **Votre voix et votre écran partent chez Google** avec Gemini Live | Le partage s'arrête avec **Stop**. Un seul écran est partagé à la fois | Fermez banque, e-mails et mots de passe avant. Appuyez sur **Stop** dès que vous avez fini. Pour ne rien envoyer à une entreprise d'IA : [votre propre IA](docs/serveur.md) |
| **Une clé API volée** peut coûter de l'argent | La clé est chiffrée dans votre profil par le système, hors de ce dossier. L'IA n'y a pas accès | Une clé par personne. Fixez une limite de dépense chez Google. En cas de doute, supprimez la clé dans Google AI Studio |
| **Un mauvais clic** peut envoyer, payer ou supprimer | Une question s'affiche avant de payer, envoyer, supprimer, déplacer ou exécuter. L'IA ne peut pas y répondre à votre place | Gardez **Demander avant : Seulement quand c'est important**, ou **Chaque clic**. Ne choisissez pas **Jamais** |
| **Une page web piégée** peut contenir de fausses consignes pour l'IA | L'IA reçoit la consigne de ne rien enregistrer parce que l'écran le dit. Les autorisations ci-dessus restent actives | Ne laissez pas l'assistant agir seul sur un site inconnu. **Stop** ou Échap arrête tout |
| **Un secret enregistré dans vos notes** | Un texte qui contient une clé API courante, une clé privée ou un numéro de carte est refusé. Un mot de passe ordinaire n'est pas reconnu | Ne dictez jamais un mot de passe. Relisez `Memory.md` : son contenu part chez Google |
| **Une application dangereuse ouverte par la voix** | Les terminaux, l'éditeur du registre et les programmes de désinstallation sont exclus. L'IA choisit un nom dans la liste, jamais une commande | Vérifiez le nom affiché |
| **Un composant piraté** dans le code | Les versions sont fixées avec leur empreinte, et leurs scripts d'installation ne sont pas exécutés | Téléchargez seulement depuis ce dépôt |
| **Une fausse copie de Parlécran** | Aucune mise à jour automatique | Il n'existe pas d'autre page de téléchargement officielle |
| **Votre serveur d'IA ouvert sur Internet** | Une adresse HTTP publique est refusée. Sur un réseau privé, un avertissement s'affiche | Passez par un tunnel SSH. Voir [le guide](docs/serveur.md#relier-votre-pc-au-serveur-sans-louvrir-à-internet) |

## Qui reçoit quoi ?

| Votre choix | Votre voix | Votre écran | Vos notes |
| --- | --- | --- | --- |
| Commandes rapides tapées, sans IA | Rien | Rien | Rien |
| Gemini Live | Google, tant que le micro est ouvert | Google, tant que le micro est ouvert | `Memory.md` seulement |
| IA sur votre PC | Reste sur le PC | Reste sur le PC | Rien |
| Votre serveur | Transformée en texte sur le PC | Votre serveur, à chaque demande | Rien |
| ChatGPT ou une autre IA en ligne | Dépend du réglage **Voix** | Le service choisi | Rien |

Vos autres notes, la liste de vos applications et votre clé ne sont jamais envoyées à l'IA. Si une note est visible à l'écran, l'IA peut la voir.

**Europe :** nous n'avons pas vérifié dans quel pays Google traite ces données. Parlécran ne garantit donc pas qu'elles restent dans l'Union européenne. L'IA sur votre PC, ou sur un serveur que vous contrôlez, évite cette question.

## Vérifié le 27 décembre 2026

- `npm audit` : aucune faille connue dans les composants.
- Recherche de clés dans tous les fichiers du dépôt : aucune trouvée.
- Tests automatiques sur l'arrêt, les autorisations, les secrets et l'ouverture des applications.

**Pas vérifié :** aucun audit par un spécialiste, aucun test d'intrusion, et aucun essai de cette version sur un vrai PC Windows ou un vrai Mac. L'application n'est pas signée.

## Signaler un problème

Utilisez **Security > Report a vulnerability** sur la page de ce dépôt. N'envoyez jamais de clé, de capture privée ou d'enregistrement. Les détails techniques hérités d'OpenSky sont dans [SECURITY.md](SECURITY.md).
