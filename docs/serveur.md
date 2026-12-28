[← Parlécran](../README.md) · [Français](#utiliser-votre-propre-ia) · [English](#english)

# Utiliser votre propre IA

Vous avez un bon PC ou un serveur puissant ? Parlécran peut utiliser une IA que vous faites tourner vous-même. Votre écran ne part alors chez aucune entreprise d'IA. Vous débutez ? Commencez par [Gemini Live, ou tout chez vous ?](gemini-ou-local.md)

**Cette connexion vient d'OpenSky. Elle n'a pas encore été essayée avec Parlécran sur un vrai PC.**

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
| Carte graphique de 24 Go ou serveur | `qwen3-vl:30b-a3b-instruct` | 20 Go |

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
5. Posez une question sur votre écran, par exemple « Quel est le total de cette facture ? ». Essayez aussi « Montre-moi le bouton Enregistrer » : une étiquette s'affiche, sans clic. [Nos essais](gemini-ou-local.md#nos-premiers-essais).

Ollama propose aussi des modèles dans le cloud. Avec cette adresse, Parlécran les refuse. Désactivez quand même les fonctions cloud d'Ollama : [comment faire](gemini-ou-local.md#avec-une-ia-gratuite-sur-windows).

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

Avec ce tunnel, Parlécran croit qu'Ollama est sur votre PC, et les réglages l'affichent ainsi. En réalité, votre écran va sur votre serveur.

Si vous louez le serveur, son hébergeur peut techniquement accéder à la machine. Choisissez son pays et lisez son contrat.

## Pour que ce soit agréable avec une IA locale

- Utilisez les commandes rapides le plus possible. Elles n'attendent pas l'IA.
- Demandez **une étape à la fois** : « Ouvre les réglages », puis « Montre-moi les sous-titres ».
- Dites « Affiche les numéros », puis « Clique sur le 6 ».
- Commencez avec le modèle 4B. Prenez un modèle plus gros seulement s'il se trompe souvent.
- Gardez Gemini pour les longues conversations et les rapports, sans données privées à l'écran.

---

# English

Do you have a good PC or a powerful server? Parlécran can use an AI that you run yourself. Your screen then goes to no AI company. New to this? Start with [Gemini Live, or everything at home?](gemini-ou-local.md#gemini-live-or-everything-at-home)

**This connection comes from OpenSky. It hasn't been tried with Parlécran on a real PC yet.**

## Is it as good as Gemini Live?

**No, not entirely.** It is close when it finds a button or answers a question about the screen. The conversation is different.

| | Gemini Live | Your own AI |
| --- | --- | --- |
| Conversation | Live, while you speak | You take turns: you speak, then it answers |
| Vision | A stream of pictures, up to one per second | One picture per request |
| Voice | Gemini's natural voice | A voice installed in Windows |
| Reports and memory | Yes | Not yet |
| “Look at screen 2” | Yes | No. The AI sees the screen you're using |
| Quick commands | Yes | Yes, the same and immediate |
| Permission questions | Yes | Yes, the same |
| Privacy | Voice and screen go to Google | Everything stays with you |
| Price | Set by Google | Your hardware and electricity |

## How long does it take?

These measurements come from OpenSky's author, on an M3 Max Mac with 48 GB of memory. **We haven't measured anything on a Windows PC or an NVIDIA card.** Your hardware changes the result.

| Model | Median time to find a button | Buttons found |
| --- | ---: | ---: |
| Qwen3-VL 2B | 1.1 s | 7 of 7 |
| Qwen3-VL 4B | 2.3 s | 7 of 7 |
| Qwen3-VL 8B | 4.9 s | 7 of 7 |
| Gemini 4 Live, for comparison | about 1.3 s, in another test | 10 requests of 10 |

Seven buttons in one app is a small test. With your own AI, add the pause at the end of your sentence and speech recognition, measured at about 0.4 s on the same Mac. A task with five steps takes about five times as long. [Original measurements](latency.md#local-models).

## Which model for which machine?

| Your machine | Model to start with | Download |
| --- | --- | ---: |
| PC without a graphics card, 8 GB of memory | **Keep it on this PC**, in the app | 1.9 GB |
| Small graphics card, 6 to 8 GB | `qwen3-vl:4b-instruct` | 3.3 GB |
| Graphics card with 12 to 16 GB | `qwen3-vl:8b-instruct` | about 6.2 GB |
| Graphics card with 24 GB, or a server | `qwen3-vl:30b-a3b-instruct` | 20 GB |

The sizes come from the [Ollama library](https://ollama.com/library/qwen3-vl/tags). The “machine” column is our estimate: the model has to fit in the card's memory, with some room left. A larger model understands long requests better, but isn't always faster.

**Keep it on this PC** uses a program that comes with the OpenSky app, so OpenSky has to be installed on the same Windows PC. The same goes for speech recognition on the PC. Without OpenSky, type your requests or follow [this guide](local.md#add-voice-with-whisper).

## With Ollama, on the same PC

1. Install [Ollama](https://ollama.com/download).
2. In PowerShell, download a model:

```powershell
ollama pull qwen3-vl:4b-instruct
```

3. In Parlécran, open **Settings > Your AI > Switch > Connect your own server**.
4. Enter `http://localhost:11434/v1`, press **Connect**, choose the model, then **Continue**.
5. Ask something about your screen, for example “What is the total of this invoice?”. Also try “Point to the Save button”: a label appears, without a click. [Our trials](gemini-ou-local.md#our-first-trials).

Ollama also offers models in the cloud. With this address, Parlécran refuses them. Still turn off Ollama's cloud features: [how to do it](gemini-ou-local.md#with-a-free-ai-on-windows).

## With a powerful server

**Ollama** is the simplest. **vLLM** suits several people better. An example for a Linux server with a large graphics card, to adapt:

```sh
vllm serve Qwen/Qwen3-VL-32B-Instruct --host 127.0.0.1 --port 8000 --api-key YOUR_KEY --enable-auto-tool-choice --tool-call-parser hermes
```

The last two options let the model ask for a click. Without them, it describes the action and doesn't do it. They come from a [deployment example for this model](https://docs.baseten.co/examples/models/llm/qwen3-vl.md). For a Qwen3.5 model, the [vLLM recipe](https://docs.vllm.ai/projects/recipes/en/latest/Qwen/Qwen3.5.html) gives `qwen3_coder`. **We haven't tried these commands.** An uncompressed model with 32 billion parameters needs far more than 24 GB.

### Connect your PC to the server, without opening it to the internet

Ollama has no password. **Never open its port to the internet.** An SSH tunnel encrypts everything, and Windows already has it:

```powershell
ssh -N -L 11434:localhost:11434 user@server-address
```

Leave that window open. In Parlécran, the address stays `http://localhost:11434/v1`. For vLLM, replace both `11434` with `8000`.

With this tunnel, Parlécran takes Ollama to be on your PC, and the settings say so. In fact, your screen goes to your server.

If you rent the server, its host can technically reach the machine. Choose its country and read its contract.

## Make it pleasant with a local AI

- Use quick commands as much as you can. They don't wait for the AI.
- Ask for **one step at a time**: “Open the settings”, then “Show me the subtitles”.
- Say “Show numbers”, then “Click 6”.
- Start with the 4B model. Take a larger one only if it often gets things wrong.
- Keep Gemini for long conversations and reports, with no private data on the screen.
