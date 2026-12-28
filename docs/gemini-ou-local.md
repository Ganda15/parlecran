[← Parlécran](../README.md) · [Français](#gemini-live-ou-tout-chez-vous-) · [English](#gemini-live-or-everything-at-home)

# Gemini Live, ou tout chez vous ?

Vous avez peur d'envoyer votre écran sur Internet ? C'est une bonne question. Parlécran vous laisse le choix, et vous pouvez changer quand vous voulez.

| | Gemini Live | Tout chez vous |
| --- | --- | --- |
| Où vont votre voix et votre écran | Chez Google, tant que le micro est ouvert | Nulle part |
| Conversation | Naturelle, pendant que vous parlez | Chacun son tour, plus lente |
| Prix | À l'usage | Gratuit, sur votre ordinateur |
| Il faut | Une clé Google | Un modèle à télécharger, et assez de mémoire |
| Essayé avec Parlécran sur un vrai PC | Oui | **Pas encore** |

**Notre conseil :** Gemini Live pour parler et apprendre, avec des fenêtres sans rien de privé. Une IA chez vous pour vos papiers, vos e-mails et tout ce qui est personnel.

## Obtenir une clé Gemini

Une clé API est un long mot de passe. Elle dit à Google qui utilise Gemini, et qui paie. Il faut avoir 18 ans ou plus.

1. Ouvrez [Google AI Studio](https://aistudio.google.com/api-keys) et connectez-vous avec un compte Google.
2. À la première visite, Google crée souvent un projet et une clé tout seul. Sinon, cliquez sur **Create API key** et suivez la fenêtre.
3. **En Europe, en Suisse et au Royaume-Uni**, activez la facturation : cliquez sur **Set up billing** à côté du projet. Google demande un paiement d'avance, en général à partir de 5 $, parfois plus.
4. **N'activez pas la recharge automatique** (*auto-reload*). Quand le crédit est fini, la clé s'arrête, avec environ 10 minutes de retard possible.
5. Ajoutez une limite par mois : page **Spend**, puis **Monthly spend cap** et **Edit spend cap**.
6. Copiez la clé. Dans Parlécran, choisissez **Utiliser une clé API**, collez-la, puis choisissez **Gemini 4 Live**.

Ne montrez jamais votre clé : ni dans un message, ni dans une capture d'écran, ni sur GitHub. Si quelqu'un l'a vue, créez-en une nouvelle, puis supprimez l'ancienne.

Les boutons de Google peuvent changer. Ses pages officielles : [clés](https://aistudio.google.com/docs/api-key), [facturation](https://aistudio.google.com/docs/billing), [prix](https://ai.google.dev/gemini-api/docs/pricing). Une heure avec 30 demandes coûte environ 1 $, et beaucoup plus si le micro reste ouvert : [notre calcul](comparaison.md#prix-pour-une-heure).

### Ce que Google fait de vos données

D'après ses pages, au 28 décembre 2026 :

- Avec les services payants, Google n'utilise pas vos données pour améliorer ses produits. En Europe, en Suisse et au Royaume-Uni, cette règle vaut pour tous les services de l'API Gemini.
- Google garde les demandes et les réponses [55 jours](https://ai.google.dev/gemini-api/docs/usage-policies) pour repérer les abus. Des employés autorisés peuvent les voir.
- Les données peuvent être traitées hors de l'Union européenne : [conditions](https://ai.google.dev/gemini-api/terms).

Donc, avant d'ouvrir le micro, fermez votre banque, vos e-mails et vos documents privés. Appuyez sur **Stop** dès que vous avez fini.

## Tout garder chez vous

« Local » veut dire que l'IA travaille dans votre ordinateur. Votre écran ne part pas sur Internet.

### Le plus simple : aucune IA

Tapez « Ouvre YouTube », « Descends » ou « Affiche les numéros ». Ces [commandes rapides](commands.md) n'utilisent aucune IA. Elles sont immédiates, gratuites, et marchent sans clé.

### Avec une IA gratuite sur Windows

1. Installez [Ollama](https://ollama.com/download), un programme gratuit qui fait tourner des IA chez vous.
2. Ouvrez PowerShell et interdisez-lui les modèles en ligne :

```powershell
setx OLLAMA_NO_CLOUD 1
```

3. Quittez Ollama avec son icône près de l'horloge, puis rouvrez-le. Ouvrez une nouvelle fenêtre PowerShell et téléchargez un modèle :

```powershell
ollama pull qwen3-vl:4b-instruct
```

4. Dans Parlécran, ouvrez **Réglages > Votre IA > Changer > Connecter votre propre serveur**.
5. Entrez `http://localhost:11434/v1`, appuyez sur **Connecter**, choisissez le modèle, puis **Continuer**.
6. Posez une question sur votre écran, par exemple « Quel est le total de cette facture ? ».

**Depuis la version 0.1.19, Parlécran reconnaît Ollama sur votre PC** et lui parle directement. « Montre-moi le bouton Enregistrer » pose une étiquette sur le bouton, sans cliquer. Nous n'avons pas encore essayé un vrai clic : [nos essais](#nos-premiers-essais).

Vous aviez déjà connecté Ollama dans une version plus ancienne ? Refaites les étapes 4 et 5 une fois.

`localhost` veut dire « cet ordinateur ».

**Pour parler au lieu de taper**, il faut aussi Whisper, qui transforme la voix en texte sur votre PC. Parlécran utilise celui d'[OpenSky](https://github.com/saadkamal/opensky), s'il est installé sur le même PC. Sur Mac, suivez [ce guide](local.md#add-voice-with-whisper).

### Vérifiez vous-même que rien ne part

Coupez le Wi-Fi, puis refaites une demande sur votre écran. Si l'IA répond encore, elle est bien dans votre ordinateur.

Nous l'avons fait le 28 décembre 2026, sur un ordinateur Linux sans aucun réseau : Parlécran et Ollama ont répondu. Nous avons aussi noté chaque adresse Internet que les programmes cherchaient :

- **Ollama, après l'étape 2 :** aucune. Sans l'étape 2, il cherche `ollama.com` au démarrage.
- **Parlécran 0.1.19 :** aucune. Jusqu'à la version 0.1.18, il téléchargeait au démarrage un dictionnaire d'orthographe chez Google, qui voyait alors votre adresse IP. C'est supprimé.

Le reste d'Internet sert à télécharger les programmes et le modèle, et à ouvrir les sites que vous demandez. Ollama écrit qu'il [ne voit pas vos demandes](https://docs.ollama.com/faq) quand le modèle tourne chez vous. Un modèle dont le nom contient `cloud` travaille chez Ollama. Depuis la version 0.1.19, Parlécran ne le propose plus et le refuse quand Ollama est sur votre PC.

## Que font les autres pour garder leurs données ?

**Des programmes gratuits qui font tourner une IA chez vous.** Parlécran est prévu pour se connecter aux quatre, avec **Connecter votre propre serveur**. Nous avons essayé Ollama, sous Linux. Pas encore les trois autres.

| Programme | Pour qui | Adresse habituelle |
| --- | --- | --- |
| [Ollama](https://ollama.com/download) | Le plus simple avec Parlécran : une seule commande | `http://localhost:11434/v1` |
| [LM Studio](https://lmstudio.ai/) | Ceux qui préfèrent une fenêtre et des boutons. Il écrit que [vos messages restent sur votre ordinateur](https://lmstudio.ai/app-privacy) avec un modèle local | `http://localhost:1234/v1` |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Ceux qui aiment tout régler | `http://localhost:8080/v1` |
| [vLLM](https://github.com/vllm-project/vllm) | Un serveur puissant, pour plusieurs personnes | `http://localhost:8000/v1` |

**La commande vocale de votre ordinateur.** Elle ne comprend pas l'écran comme une IA et ne répond pas à vos questions. Mais elle clique, écrit et ouvre des applications, et votre voix est traitée sur l'ordinateur :

- **Windows 11 :** l'[accès vocal](https://support.microsoft.com/topic/set-up-voice-access-9fc44e29-12bf-4d86-bc4e-e9bb69df9a0e) marche sans Internet, en français aussi, après un premier téléchargement.
- **Mac :** le [contrôle vocal](https://support.apple.com/102225) traite le son sur l'appareil.

Si cela vous suffit, c'est la solution la plus simple, et elle est déjà installée.

## Quel modèle gratuit choisir ?

| Mémoire de la carte graphique, ou mémoire partagée | Modèle | Taille |
| --- | --- | ---: |
| Petit PC, ou pour aller au plus vite | `qwen3-vl:2b-instruct` | 1,9 Go |
| 6 à 8 Go | **`qwen3-vl:4b-instruct`**, pour commencer | 3,3 Go |
| 12 à 16 Go | `qwen3-vl:8b-instruct` | 6,2 Go |
| 24 Go, ou un Mac avec 32 Go et plus | `qwen3-vl:30b-a3b-instruct`, le plus fort des quatre | 20 Go |

La première colonne est notre estimation. Ces modèles sont libres (licence Apache 2.0) et [leur créateur](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) les a entraînés à reconnaître les boutons d'un écran.

**Pourquoi le modèle « 30b » peut être rapide :** il est grand, mais il n'utilise qu'environ un dixième de lui-même pour chaque mot. Il lui faut beaucoup de mémoire, et moins de calcul qu'un modèle classique de cette taille. Nous ne l'avons pas mesuré.

**Prenez un nom qui finit par `instruct`.** Des modèles plus récents, comme Qwen3.5 et Qwen3.6, réfléchissent longtemps avant de répondre. Avec Ollama sur votre PC, Parlécran 0.1.19 leur demande de répondre tout de suite, mais nous ne les avons pas essayés. Avec un autre programme, il ne sait pas encore le faire.

Pour un serveur puissant : [serveur.md](serveur.md).

## Pourquoi l'IA locale est plus lente que Gemini Live

Imaginez deux personnes. La première vous écoute et regarde votre écran **pendant** que vous parlez. La deuxième attend la fin de votre phrase, l'écrit, regarde une photo de l'écran, réfléchit, puis lit sa réponse à voix haute.

| Étape | Gemini Live | IA locale |
| --- | --- | --- |
| Écouter | Pendant votre phrase | Après votre phrase, environ 0,4 s |
| Regarder l'écran | Déjà fait, jusqu'à une image par seconde | Une image par demande, de 1,1 à 4,9 s |
| Répondre | Une voix, tout de suite | Du texte, lu ensuite par la voix de Windows |

Les temps locaux viennent d'[OpenSky](latency.md#local-models), sur un Mac M3 Max très puissant. **Votre PC peut être plus lent. Nous n'avons rien mesuré sous Windows.** Sans carte graphique, comptez plutôt en dizaines de secondes : [nos essais](#nos-premiers-essais).

Il y a deux autres raisons :

- **La machine.** Google utilise de très gros ordinateurs faits pour l'IA. Chez vous, une seule puce fait tout.
- **La mémoire.** Si le modèle ne tient pas dans la mémoire de la carte graphique, le processeur prend le relais, beaucoup plus lentement.

## Rendre l'IA locale plus rapide

1. Utilisez les commandes rapides pour les gestes simples.
2. Demandez une seule étape à la fois.
3. Prenez un modèle **plus petit**. Il doit tenir en entier dans la mémoire.
4. Tapez `ollama ps` dans PowerShell pendant une réponse. `100% GPU` veut dire que la carte graphique fait tout le travail. `CPU` veut dire que c'est le processeur, donc lent.
5. Mettez à jour le pilote de votre carte graphique. Sous Windows, Ollama accepte les cartes NVIDIA et AMD, et beaucoup d'autres, dont Intel, [grâce à Vulkan](https://docs.ollama.com/gpu).
6. La première réponse est toujours la plus longue : le modèle se charge.

## Nos premiers essais

Le 28 décembre 2026, avec Parlécran 0.1.19 et Ollama 0.40.26, par **Connecter votre propre serveur**. L'ordinateur est un serveur Linux avec 4 cœurs de processeur, sans carte graphique et sans réseau. Chaque demande a été faite une à trois fois, sur une fausse facture.

| Demande tapée | `qwen3-vl:2b-instruct` | `qwen3-vl:4b-instruct` |
| --- | --- | --- |
| « Quel est le total de la facture ? » | Juste, 41 s | Juste, 64 s |
| « Montre-moi le bouton Enregistrer » | Étiquette sur le bouton, 37 s | Étiquette sur le bouton, 48 s |
| « Clique sur Enregistrer » | Répond « Enregistrer » sans cliquer, 43 s | Bon endroit choisi, 55 s. Vrai clic pas encore essayé |

Pour cliquer, prenez donc le modèle 4B. La toute première demande est plus longue, car le modèle se charge : une fois, le 4B n'avait pas fini après 95 secondes. Ces temps ne disent pas ce que fera un PC avec une carte graphique.

Avec la version 0.1.18, les deux modèles répondaient aux questions, mais ne montraient aucun bouton.

**Vous avez essayé ?** Votre PC, votre modèle et votre temps d'attente aideraient beaucoup de monde : [racontez-le ici](../CONTRIBUTING.md).

---

# Gemini Live, or everything at home?

Are you afraid of sending your screen over the internet? That is a good question to ask. Parlécran gives you the choice, and you can change it at any time.

| | Gemini Live | Everything at home |
| --- | --- | --- |
| Where your voice and screen go | To Google, while the microphone is open | Nowhere |
| Conversation | Natural, while you speak | You take turns, slower |
| Price | Pay as you go | Free, on your computer |
| You need | A Google key | A model to download, and enough memory |
| Tried with Parlécran on a real PC | Yes | **Not yet** |

**Our advice:** Gemini Live to talk and learn, with nothing private in your windows. An AI at home for your papers, your email and anything personal.

## Get a Gemini key

An API key is a long password. It tells Google who is using Gemini, and who pays. You must be 18 or over.

1. Open [Google AI Studio](https://aistudio.google.com/api-keys) and sign in with a Google account.
2. On your first visit, Google often creates a project and a key by itself. If not, click **Create API key** and follow the window.
3. **In Europe, Switzerland and the United Kingdom**, turn on billing: click **Set up billing** next to the project. Google asks you to pay in advance, usually from $5, sometimes more.
4. **Don't turn on auto-reload.** When the credit is used up, the key stops, with a possible delay of about 10 minutes.
5. Add a monthly limit: **Spend** page, then **Monthly spend cap** and **Edit spend cap**.
6. Copy the key. In Parlécran, choose **Use an API key**, paste it, then choose **Gemini 4 Live**.

Never show your key: not in a message, a screenshot or on GitHub. If someone has seen it, create a new one, then delete the old one.

Google's buttons can change. Its official pages: [keys](https://aistudio.google.com/docs/api-key), [billing](https://aistudio.google.com/docs/billing), [prices](https://ai.google.dev/gemini-api/docs/pricing). One hour with 30 requests costs about $1, and much more if the microphone stays open: [our calculation](comparaison.md#price-for-one-hour).

### What Google does with your data

According to its pages, on December 28, 2026:

- With paid services, Google doesn't use your data to improve its products. In Europe, Switzerland and the United Kingdom, this rule covers all Gemini API services.
- Google keeps requests and answers for [55 days](https://ai.google.dev/gemini-api/docs/usage-policies) to detect abuse. Authorized employees can see them.
- Data can be processed outside the European Union: [terms](https://ai.google.dev/gemini-api/terms).

So before you open the microphone, close your bank, your email and your private documents. Press **Stop** as soon as you have finished.

## Keep everything at home

“Local” means that the AI works inside your computer. Your screen doesn't go to the internet.

### The simplest way: no AI

Type “Open YouTube”, “Scroll down” or “Show numbers”. These [quick commands](commands.md) use no AI. They are immediate, free, and work without a key.

### With a free AI on Windows

1. Install [Ollama](https://ollama.com/download), a free program that runs AI models at home.
2. Open PowerShell and turn off its online models:

```powershell
setx OLLAMA_NO_CLOUD 1
```

3. Quit Ollama with its icon near the clock, then open it again. Open a new PowerShell window and download a model:

```powershell
ollama pull qwen3-vl:4b-instruct
```

4. In Parlécran, open **Settings > Your AI > Switch > Connect your own server**.
5. Enter `http://localhost:11434/v1`, press **Connect**, choose the model, then **Continue**.
6. Ask something about your screen, for example “What is the total of this invoice?”.

**Since version 0.1.19, Parlécran recognizes Ollama on your PC** and talks to it directly. “Point to the Save button” puts a label on the button, without clicking. We haven't tried a real click yet: [our trials](#our-first-trials).

Did you already connect Ollama in an older version? Do steps 4 and 5 again once.

`localhost` means “this computer”.

**To speak instead of typing**, you also need Whisper, which turns speech into text on your PC. Parlécran uses the one in [OpenSky](https://github.com/saadkamal/opensky), if it is installed on the same PC. On a Mac, follow [this guide](local.md#add-voice-with-whisper).

### Check for yourself that nothing leaves

Turn off Wi-Fi, then ask something about your screen again. If the AI still answers, it really is inside your computer.

We did this on December 28, 2026, on a Linux computer without any network: Parlécran and Ollama answered. We also noted every internet address the programs looked for:

- **Ollama, after step 2:** none. Without step 2, it looks for `ollama.com` when it starts.
- **Parlécran 0.1.19:** none. Up to version 0.1.18, it downloaded a spelling dictionary from Google when it started, and Google then saw your IP address. That is gone.

Otherwise, the internet is used to download the programs and the model, and to open the websites you ask for. Ollama says that it [doesn't see your requests](https://docs.ollama.com/faq) when the model runs at home. A model with `cloud` in its name works on Ollama's computers. Since version 0.1.19, Parlécran no longer offers it and refuses it when Ollama is on your PC.

## What do others do to keep their data?

**Free programs that run an AI at home.** Parlécran is made to connect to all four, with **Connect your own server**. We have tried Ollama, on Linux. Not the other three yet.

| Program | Who it suits | Usual address |
| --- | --- | --- |
| [Ollama](https://ollama.com/download) | The simplest with Parlécran: one command | `http://localhost:11434/v1` |
| [LM Studio](https://lmstudio.ai/) | People who prefer a window with buttons. It says that [your messages stay on your computer](https://lmstudio.ai/app-privacy) with a local model | `http://localhost:1234/v1` |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | People who like to adjust everything | `http://localhost:8080/v1` |
| [vLLM](https://github.com/vllm-project/vllm) | A powerful server, for several people | `http://localhost:8000/v1` |

**Your computer's own voice control.** It doesn't understand the screen as an AI does, and it doesn't answer your questions. But it clicks, types and opens apps, and your voice is processed on the computer:

- **Windows 11:** [voice access](https://support.microsoft.com/topic/set-up-voice-access-9fc44e29-12bf-4d86-bc4e-e9bb69df9a0e) works without the internet, after one first download.
- **Mac:** [Voice Control](https://support.apple.com/102225) processes the sound on the device.

If that is enough for you, it is the simplest solution, and it is already installed.

## Which free model?

| Graphics card memory, or shared memory | Model | Size |
| --- | --- | ---: |
| Small PC, or to go as fast as possible | `qwen3-vl:2b-instruct` | 1.9 GB |
| 6 to 8 GB | **`qwen3-vl:4b-instruct`**, to start with | 3.3 GB |
| 12 to 16 GB | `qwen3-vl:8b-instruct` | 6.2 GB |
| 24 GB, or a Mac with 32 GB or more | `qwen3-vl:30b-a3b-instruct`, the strongest of the four | 20 GB |

The first column is our estimate. These models are open (Apache 2.0 licence), and [their maker](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) trained them to recognize the buttons on a screen.

**Why the “30b” model can be fast:** it is large, but uses only about a tenth of itself for each word. It needs a lot of memory, and less calculation than an ordinary model of that size. We haven't measured it.

**Take a name that ends with `instruct`.** Newer models, such as Qwen3.5 and Qwen3.6, think for a long time before they answer. With Ollama on your PC, Parlécran 0.1.19 asks them to answer straight away, but we haven't tried them. With another program, it can't do that yet.

For a powerful server: [serveur.md](serveur.md#english).

## Why local AI is slower than Gemini Live

Imagine two people. The first one listens to you and watches your screen **while** you speak. The second one waits for the end of your sentence, writes it down, looks at a photo of the screen, thinks, then reads the answer aloud.

| Step | Gemini Live | Local AI |
| --- | --- | --- |
| Listen | During your sentence | After your sentence, about 0.4 s |
| Look at the screen | Already done, up to one picture per second | One picture per request, 1.1 to 4.9 s |
| Answer | A voice, straight away | Text, then read by the Windows voice |

The local times come from [OpenSky](latency.md#local-models), on a very powerful M3 Max Mac. **Your PC may be slower. We haven't measured anything on Windows.** Without a graphics card, think in tens of seconds: [our trials](#our-first-trials).

There are two other reasons:

- **The machine.** Google uses very large computers made for AI. At home, one chip does everything.
- **The memory.** If the model doesn't fit in the graphics card's memory, the processor takes over, much more slowly.

## Make local AI faster

1. Use quick commands for simple gestures.
2. Ask for one step at a time.
3. Take a **smaller** model. It has to fit completely in memory.
4. Type `ollama ps` in PowerShell during an answer. `100% GPU` means that the graphics card does all the work. `CPU` means the processor, so it is slow.
5. Update your graphics card's driver. On Windows, Ollama accepts NVIDIA and AMD cards, and many others, including Intel, [through Vulkan](https://docs.ollama.com/gpu).
6. The first answer always takes longest: the model is loading.

## Our first trials

On December 28, 2026, with Parlécran 0.1.19 and Ollama 0.40.26, through **Connect your own server**. The computer is a Linux server with 4 processor cores, no graphics card and no network. Each request was made one to three times, on a made-up invoice.

| Typed request | `qwen3-vl:2b-instruct` | `qwen3-vl:4b-instruct` |
| --- | --- | --- |
| “Quel est le total de la facture ?” (what is the total) | Right, 41 s | Right, 64 s |
| “Montre-moi le bouton Enregistrer” (point to Save) | Label on the button, 37 s | Label on the button, 48 s |
| “Clique sur Enregistrer” (click Save) | Answers “Enregistrer” without clicking, 43 s | Right place chosen, 55 s. Real click not tried yet |

So take the 4B model for clicking. The very first request takes longer, because the model is loading: once, the 4B hadn't finished after 95 seconds. These times don't tell you how a PC with a graphics card will do.

With version 0.1.18, both models answered questions, but pointed to no button.

**Have you tried it?** Your PC, your model and your waiting time would help many people: [tell us here](../CONTRIBUTING.md#english).
