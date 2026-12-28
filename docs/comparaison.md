[← Parlécran](../README.md) · [Français](#comparer-les-ia) · [English](#english)

# Comparer les IA

Parlécran marche avec plusieurs IA. **Seul Gemini Live a été essayé avec Parlécran sur un vrai PC.** Les autres connexions viennent d'OpenSky, sans modification. Les chiffres de vitesse et de prix viennent des mesures et des calculs d'OpenSky.

## En bref

| IA | Entend votre voix directement | Où va l'écran | Prix | Rapports, mémoire, écran 2 |
| --- | --- | --- | --- | --- |
| **Gemini 4 Live** | Oui | Google, tant que le micro est ouvert | À l'usage, avec une offre gratuite limitée | Oui |
| Gemini 3.8 Live | Oui | Google | À l'usage | Oui |
| Gemini 4 Neon | Non, texte sur le PC | Google, à chaque demande | À l'usage | Non |
| ChatGPT | Selon le réglage **Voix** | OpenAI, à chaque demande | Dans votre abonnement | Non |
| OpenAI Realtime | Oui | OpenAI | À l'usage | Non |
| OpenRouter, Vercel, TrustedRouter | Selon le modèle | L'intermédiaire et le fournisseur du modèle | À l'usage | Non |
| DeepSeek | Non, texte sur le PC | DeepSeek, à chaque demande | À l'usage | Non |
| **IA sur ce PC**, Qwen3-VL 2B | Non, texte sur le PC | Reste sur le PC | Gratuit, 1,9 Go à télécharger | Non |
| **Votre serveur**, Ollama ou vLLM | Non, texte sur le PC | Votre serveur | Votre matériel | Non |
| Aucune IA, commandes tapées | Non | Nulle part | Gratuit | Non |

« Texte sur le PC » demande une reconnaissance vocale installée. Voir [les limites](../README.md#limites-connues).

## Vitesse

Mesures d'OpenSky sur un Mac M3 Max avec 48 Go de mémoire, le 15 décembre 2026. Les tests sont petits et différents d'un tableau à l'autre : comparez les chiffres seulement à l'intérieur d'un même tableau.

**Dix demandes à la voix sur une page de recette**, les mêmes pour chaque IA, un seul essai par IA, sans date indiquée. [Voir la mesure](https://github.com/saadkamal/opensky/blob/v0.9.18/demo/README.md) :

| IA | Demandes réussies | Attente médiane |
| --- | ---: | ---: |
| Gemini 4 Live, Google | 10 sur 10 | 1,26 s |
| Gemini 3.8 Live, Google | 10 sur 10 | 1,26 s |
| Gemini 3.8 Live, OpenRouter | 10 sur 10 | 1,49 s |
| Qwen3-VL 2B sur l'ordinateur | 10 sur 10 | 0,32 s, car six demandes simples n'ont pas eu besoin de l'IA |
| ChatGPT, GPT-6.3 Astra Fast | 7 sur 10 | 2,94 s, sur les sept réponses reçues |

**De la fin de la phrase à la première action**, avec un bureau simulé :

| IA en direct | Connexion | Première action | Réussites |
| --- | ---: | ---: | ---: |
| Gemini 4 Live, Google | 0,83 s | 1,31 s | 4 sur 4 |
| Gemini 3.8 Live, OpenRouter | 3,47 s | 1,16 s | 4 sur 4 |

**Trouver un bouton sur une image**, avec un modèle local :

| Modèle local | Temps médian | Boutons trouvés |
| --- | ---: | ---: |
| Qwen3-VL 2B | 1,1 s | 7 sur 7 |
| Gemma 3 4B | 1,6 s | 1 sur 7 |
| Qwen4 35B-A3B | 1,8 s | 7 sur 7 |
| Qwen3-VL 4B | 2,3 s | 7 sur 7 |
| Qwen3-VL 8B | 4,9 s | 7 sur 7 |

Un PC Windows sans carte graphique adaptée sera plus lent. Nous ne l'avons pas mesuré.

## Prix pour une heure

Estimation d'OpenSky en dollars, avec les tarifs publiés au 15 décembre 2026. « Régulier » veut dire 30 demandes par heure.

| IA | Léger, 10 demandes | Régulier, 30 demandes | Intense, 60 demandes |
| --- | ---: | ---: | ---: |
| Gemini Live, 20 secondes de micro par demande | 0,09 $ | 1,03 $ | 5,11 $ |
| Gemini Live, micro ouvert toute l'heure | | 5,09 $ | |
| OpenAI Realtime | 0,19 $ | 1,33 $ | 5,94 $ |
| Gemini 4 Neon par OpenRouter | 0,08 $ | 0,55 $ | 1,80 $ |
| DeepSeek, heures creuses | moins de 0,01 $ | 0,02 $ | 0,08 $ |
| IA sur votre PC ou votre serveur | 0 $ par demande | 0 $ par demande | 0 $ par demande |

**Avec Gemini Live, c'est le temps de micro ouvert qui compte le plus.** Appuyez sur **Stop** entre deux demandes. Le calcul complet : [costs.md](costs.md). Les prix changent : vérifiez [la page de Google](https://ai.google.dev/gemini-api/docs/pricing).

## IA locale ou IA en ligne ?

| | IA en ligne, Gemini Live | IA locale |
| --- | --- | --- |
| Conversation | Naturelle, pendant que vous parlez | Chacun son tour |
| Longues tâches | Meilleure | Une étape à la fois |
| Vie privée | Voix et écran chez Google | Tout reste chez vous |
| Sans Internet | Non | Oui, une fois installée |
| Installation | Une clé à coller | 1,9 Go ou plus, et une bonne machine |

**Pas à pas, pour les deux :** [Gemini Live, ou tout chez vous ?](gemini-ou-local.md)

**Notre conseil :** Gemini 4 Live pour parler et apprendre, avec des fenêtres sans données privées. Une IA locale pour tout ce qui est personnel. Les commandes rapides tapées pour les gestes simples. Le guide pour installer votre IA : [serveur.md](serveur.md).

---

# English

Parlécran works with several AIs. **Only Gemini Live has been tried with Parlécran on a real PC.** The other connections come from OpenSky, unchanged. The speed and price figures come from OpenSky's measurements and calculations.

## At a glance

| AI | Hears your voice directly | Where the screen goes | Price | Reports, memory, screen 2 |
| --- | --- | --- | --- | --- |
| **Gemini 4 Live** | Yes | Google, while the microphone is open | Pay as you go, with a limited free offer | Yes |
| Gemini 3.8 Live | Yes | Google | Pay as you go | Yes |
| Gemini 4 Neon | No, text on the PC | Google, with each request | Pay as you go | No |
| ChatGPT | Depends on the **Voice** setting | OpenAI, with each request | Part of your plan | No |
| OpenAI Realtime | Yes | OpenAI | Pay as you go | No |
| OpenRouter, Vercel, TrustedRouter | Depends on the model | The gateway and the model's provider | Pay as you go | No |
| DeepSeek | No, text on the PC | DeepSeek, with each request | Pay as you go | No |
| **AI on this PC**, Qwen3-VL 2B | No, text on the PC | Stays on the PC | Free, 1.9 GB to download | No |
| **Your server**, Ollama or vLLM | No, text on the PC | Your server | Your hardware | No |
| No AI, typed commands | No | Nowhere | Free | No |

“Text on the PC” needs speech recognition to be installed. See [the limits](../README.md#known-limits).

## Speed

Measured by OpenSky on an M3 Max Mac with 48 GB of memory, on December 15, 2026. The tests are small and differ from one table to the next: only compare figures inside the same table.

**Ten spoken requests on a recipe page**, the same for each AI, one run per AI, with no date given. [See the measurement](https://github.com/saadkamal/opensky/blob/v0.9.18/demo/README.md):

| AI | Correct requests | Median wait |
| --- | ---: | ---: |
| Gemini 4 Live, Google | 10 of 10 | 1.26 s |
| Gemini 3.8 Live, Google | 10 of 10 | 1.26 s |
| Gemini 3.8 Live, OpenRouter | 10 of 10 | 1.49 s |
| Qwen3-VL 2B on the computer | 10 of 10 | 0.32 s, because six simple requests didn't need the AI |
| ChatGPT, GPT-6.3 Astra Fast | 7 of 10 | 2.94 s, over the seven answers received |

**From the end of the sentence to the first action**, with a simulated desktop:

| Live AI | Connection | First action | Correct |
| --- | ---: | ---: | ---: |
| Gemini 4 Live, Google | 0.83 s | 1.31 s | 4 of 4 |
| Gemini 3.8 Live, OpenRouter | 3.47 s | 1.16 s | 4 of 4 |

**Finding a button in a picture**, with a local model:

| Local model | Median time | Buttons found |
| --- | ---: | ---: |
| Qwen3-VL 2B | 1.1 s | 7 of 7 |
| Gemma 3 4B | 1.6 s | 1 of 7 |
| Qwen4 35B-A3B | 1.8 s | 7 of 7 |
| Qwen3-VL 4B | 2.3 s | 7 of 7 |
| Qwen3-VL 8B | 4.9 s | 7 of 7 |

A Windows PC without a suitable graphics card will be slower. We haven't measured it.

## Price for one hour

Estimated by OpenSky in US dollars, with the rates published on December 15, 2026. “Regular” means 30 requests per hour.

| AI | Light, 10 requests | Regular, 30 requests | Heavy, 60 requests |
| --- | ---: | ---: | ---: |
| Gemini Live, 20 seconds of microphone per request | $0.09 | $1.03 | $5.11 |
| Gemini Live, microphone open all hour | | $5.09 | |
| OpenAI Realtime | $0.19 | $1.33 | $5.94 |
| Gemini 4 Neon through OpenRouter | $0.08 | $0.55 | $1.80 |
| DeepSeek, off-peak | under $0.01 | $0.02 | $0.08 |
| AI on your PC or server | $0 per request | $0 per request | $0 per request |

**With Gemini Live, the time with the microphone open matters most.** Press **Stop** between requests. The full calculation: [costs.md](costs.md). Prices change, so check [Google's page](https://ai.google.dev/gemini-api/docs/pricing).

## Local or online AI?

| | Online AI, Gemini Live | Local AI |
| --- | --- | --- |
| Conversation | Natural, while you speak | You take turns |
| Long tasks | Better | One step at a time |
| Privacy | Voice and screen go to Google | Everything stays with you |
| Without internet | No | Yes, once installed |
| Setup | One key to paste | 1.9 GB or more, and a good machine |

**Step by step, for both:** [Gemini Live, or everything at home?](gemini-ou-local.md#gemini-live-or-everything-at-home)

**Our advice:** Gemini 4 Live to talk and learn, with windows that hold no private data. A local AI for anything personal. Typed quick commands for simple actions. The guide to setting up your own AI: [serveur.md](serveur.md#english).
