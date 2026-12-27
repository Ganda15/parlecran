# Utiliser votre propre IA

Vous avez un bon PC ou un serveur puissant ? Parlécran peut utiliser une IA que vous faites tourner vous-même. Votre écran ne part alors chez aucune entreprise d'IA.

## Est-ce la même qualité que Gemini Live ?

**Non, pas entièrement.** C'est proche pour trouver un bouton ou répondre à une question sur l'écran. La conversation est différente.

| | Gemini Live | Votre propre IA |
| --- | --- | --- |
| Conversation | En direct, pendant que vous parlez | Chacun son tour : vous parlez, puis elle répond |
| Vision | Images envoyées en continu, jusqu'à une par seconde | Une image par demande |
| Voix | Voix naturelle de Gemini | Voix installée dans Windows |
| Rapports et mémoire | Oui | Pas encore |
| « Regarde l'écran 2 » | Oui | Non. L'IA voit l'écran que vous utilisez |
| Commandes rapides en français | Oui | Oui, identiques et immédiates |
| Demandes d'autorisation | Oui | Oui, identiques |
| Vie privée | Voix et écran chez Google | Tout reste chez vous |
| Prix | Selon Google | Votre matériel et votre électricité |

## Quel temps d'attente ?

Ces mesures viennent de l'auteur d'OpenSky, sur un Mac M3 Max avec 48 Go de mémoire. **Nous n'avons rien mesuré sur un PC Windows ou une carte NVIDIA.** Le résultat change avec votre matériel.

| Modèle | Temps médian pour trouver un bouton | Boutons trouvés |
| --- | ---: | ---: |
| Qwen3-VL 2B | 1,1 s | 7 sur 7 |
| Qwen3-VL 4B | 2,3 s | 7 sur 7 |
| Qwen3-VL 8B | 4,9 s | 7 sur 7 |
| Gemini 4 Live, pour comparaison | environ 1,3 s, sur un autre test | 10 demandes sur 10 |

Sept boutons dans une seule application, c'est un petit test. Avec votre propre IA, ajoutez la pause à la fin de votre phrase et la reconnaissance vocale, mesurée à 0,4 s environ sur ce même Mac. Une tâche en cinq étapes prend environ cinq fois ce temps. [Mesures d'origine](latency.md#local-models).

## Quel modèle pour quelle machine ?

| Votre machine | Modèle conseillé pour commencer | Téléchargement |
| --- | --- | ---: |
| PC sans carte graphique, 8 Go de mémoire | **Tout garder sur ce PC**, dans l'application | 1,9 Go |
| Petite carte graphique, 6 à 8 Go | `qwen3-vl:4b-instruct` | 3,3 Go |
| Carte graphique de 12 à 16 Go | `qwen3-vl:8b-instruct` | environ 6,2 Go |
| Carte graphique de 24 Go ou serveur | `qwen3-vl:30b` ou `qwen3-vl:32b` | 20 à 21 Go |

Les tailles viennent de la [bibliothèque Ollama](https://ollama.com/library/qwen3-vl/tags). La colonne « machine » est notre estimation : le modèle doit tenir dans la mémoire de la carte, avec de la marge. Un modèle plus gros comprend mieux les longues demandes, mais il n'est pas toujours plus rapide.

**Tout garder sur ce PC** se sert d'un programme inclus dans l'application OpenSky. Il faut donc qu'OpenSky soit installé sur le même PC Windows. La reconnaissance vocale locale aussi. Sans OpenSky, écrivez vos demandes ou suivez [ce guide](local.md#add-voice-with-whisper).

## Avec Ollama, sur le même PC

1. Installez [Ollama](https://ollama.com/download).
2. Dans PowerShell, téléchargez un modèle :

```powershell
ollama pull qwen3-vl:4b-instruct
```

3. Dans Parlécran, ouvrez **Réglages > Votre IA > Changer > Connecter votre propre serveur**.
4. Entrez `http://localhost:11434/v1`, appuyez sur **Connecter**, choisissez le modèle, puis **Continuer**.
5. Essayez : « Montre-moi le bouton Enregistrer ».

Ollama propose aussi des modèles dans le cloud. Pour rester chez vous, choisissez un modèle téléchargé et désactivez ses fonctions cloud.

## Avec un serveur puissant

**Ollama** est le plus simple. **vLLM** convient mieux à plusieurs personnes. Exemple pour un serveur Linux avec une grande carte graphique, à adapter :

```sh
vllm serve Qwen/Qwen3-VL-32B-Instruct --host 127.0.0.1 --port 8000 --api-key VOTRE_CLE --enable-auto-tool-choice --tool-call-parser hermes
```

Les deux dernières options permettent au modèle de demander un clic. Sans elles, il décrit l'action sans la faire. Elles viennent d'un [exemple de déploiement de ce modèle](https://docs.baseten.co/examples/models/llm/qwen3-vl.md). Pour un modèle Qwen3.5, la [recette vLLM](https://docs.vllm.ai/projects/recipes/en/latest/Qwen/Qwen3.5.html) indique `qwen3_coder`. **Nous n'avons pas essayé ces commandes.** Un modèle de 32 milliards de paramètres sans compression demande bien plus que 24 Go.

### Relier votre PC au serveur, sans l'ouvrir à Internet

Ollama n'a pas de mot de passe. **N'ouvrez jamais son port sur Internet.** Un tunnel SSH chiffre tout, et Windows sait déjà le faire :

```powershell
ssh -N -L 11434:localhost:11434 utilisateur@adresse-du-serveur
```

Laissez cette fenêtre ouverte. Dans Parlécran, l'adresse reste `http://localhost:11434/v1`. Pour vLLM, remplacez les deux `11434` par `8000`.

Si vous louez le serveur, son hébergeur peut techniquement accéder à la machine. Choisissez son pays et lisez son contrat.

## Pour que ce soit agréable avec une IA locale

- Utilisez les commandes rapides le plus possible. Elles n'attendent pas l'IA.
- Demandez **une étape à la fois** : « Ouvre les réglages », puis « Montre-moi les sous-titres ».
- Dites « Affiche les numéros », puis « Clique sur le 6 ».
- Commencez avec le modèle 4B. Prenez un modèle plus gros seulement s'il se trompe souvent.
- Gardez Gemini pour les longues conversations et les rapports, sans données privées à l'écran.
