[← Parlécran](../README.md) · [Français](#les-mesures) · [English](#english)

# Les mesures

Chaque chiffre dit qui l'a mesuré, où et ce qu'il ne prouve pas.

## Mesuré avec Parlécran 0.1.13

Le 27 décembre 2026, sur Linux, sans vrai bureau Windows, sans micro et sans appel à une IA.

| Mesure | Résultat | Ce que ça ne prouve pas |
| --- | --- | --- |
| Tests automatiques, version 0.1.22, le 28 décembre | 1 969 réussis, 0 échec, 10 ignorés, sur 1 979 | Que tout marche sur chaque PC |
| Six demandes à la suite, IA et PC simulés | 233 conversations terminées sur 240, contre 13 sur 240 avec la 0.1.12 | Un taux de réussite réel |
| Une personne clique ailleurs pendant la tâche, simulé | 600 conversations, aucune action dans la mauvaise fenêtre | Que toutes les situations ont été simulées |
| Une discussion est devant et l'IA veut taper l'adresse d'un site, simulé | 0 conversation sur 416 écrit dans la discussion, contre 176 sur 416 avec la 0.1.17 | Le comportement d'un vrai navigateur |
| Affichage d'une réaction dans la barre | 5,9 ms en médiane, 10,4 ms pour 95 % des essais, sur 20 essais | Le temps de réponse de l'IA |

## Essayé à la main, sur un vrai PC Windows

Avec Parlécran 0.1.13 et Gemini Live, une seule personne, sur un seul PC :

- ouvrir YouTube et d'autres sites, chercher, lancer une vidéo ;
- parler en français et en anglais, et passer d'une langue à l'autre ;
- changer la langue des menus sans redémarrer.

**Pas mesuré sur ce PC :** le temps de réponse exact, le taux de réussite, la mémoire utilisée. **Problème connu :** le démarrage a pris jusqu'à 3 minutes environ.

## Mesuré par OpenSky

Sur un Mac M3 Max avec 48 Go de mémoire, en décembre 2026. Les données sont dans [benchmarks](benchmarks/) et les méthodes dans [latency.md](latency.md).

| Mesure | Résultat |
| --- | --- |
| Gemini 4 Live, connexion | 0,83 s en médiane, 4 essais |
| Gemini 4 Live, de la fin de la phrase à la première action | 1,31 s en médiane, entre 0,91 et 1,58 s, 4 essais |
| Dix demandes sur une page de recette | environ 1,26 s en médiane, 10 sur 10 |
| Défilement à la voix, sans IA de vision | 266 ms en médiane, 10 essais |
| Modèle local Qwen3-VL 2B, trouver un bouton | 1,1 s en médiane, 7 sur 7 |

## Refaire les mesures

Dans le dossier du projet, après `npm ci --ignore-scripts` :

```sh
npm run check
npm run smoke
npm run costs
node scripts/results.js
```

- `npm run check` lance tous les tests. Le résultat attendu est `fail 0`.
- `npm run smoke` ouvre l'application, l'utilise et mesure la barre. Il lui faut un écran.
- `npm run costs` recalcule le prix d'une heure, sans connexion.
- `node scripts/results.js` recalcule les médianes d'OpenSky à partir des données enregistrées.

Aucune de ces commandes n'appelle une IA payante.

## Mesurer sur votre PC

Parlécran note la durée de chaque étape dans un fichier, sur votre PC. Il ne contient ni vos paroles, ni vos textes, ni vos images, et il n'est pas envoyé.

```powershell
Get-Content "$env:APPDATA\Parlecran\journal\temps.jsonl" -Tail 15
```

Pour partager un résultat, indiquez votre processeur, votre mémoire, votre version de Windows, l'IA choisie et le nombre d'essais.

---

# English

Each figure says who measured it, where, and what it doesn't prove.

## Measured with Parlécran 0.1.13

On December 27, 2026, on Linux, without a real Windows desktop, a microphone or a call to an AI.

| Measurement | Result | What it doesn't prove |
| --- | --- | --- |
| Automated tests, version 0.1.22, on December 28 | 1,969 passed, 0 failed, 10 skipped, out of 1,979 | That everything works on every PC |
| Six requests in a row, simulated AI and PC | 233 of 240 conversations finished, against 13 of 240 with 0.1.12 | A real success rate |
| A person clicks elsewhere during the task, simulated | 600 conversations, no action in the wrong window | That every situation was simulated |
| A chat is in front and the AI wants to type a website's address, simulated | 0 of 416 conversations write in the chat, against 176 of 416 with 0.1.17 | How a real browser behaves |
| Showing a reaction in the bar | 5.9 ms median, 10.4 ms for 95% of the runs, over 20 runs | How fast the AI answers |

## Tried by hand, on a real Windows PC

With Parlécran 0.1.13 and Gemini Live, one person, on one PC:

- opening YouTube and other sites, searching, playing a video;
- speaking French and English, and going from one to the other;
- changing the language of the menus without a restart.

**Not measured on that PC:** the exact response time, the success rate, the memory used. **Known problem:** the start took up to about 3 minutes.

## Measured by OpenSky

On an M3 Max Mac with 48 GB of memory, in December 2026. The data is in [benchmarks](benchmarks/) and the methods in [latency.md](latency.md).

| Measurement | Result |
| --- | --- |
| Gemini 4 Live, connection | 0.83 s median, 4 runs |
| Gemini 4 Live, from the end of the sentence to the first action | 1.31 s median, between 0.91 and 1.58 s, 4 runs |
| Ten requests on a recipe page | about 1.26 s median, 10 of 10 |
| Scrolling by voice, without a vision AI | 266 ms median, 10 runs |
| Local model Qwen3-VL 2B, finding a button | 1.1 s median, 7 of 7 |

## Repeat the measurements

In the project folder, after `npm ci --ignore-scripts`:

```sh
npm run check
npm run smoke
npm run costs
node scripts/results.js
```

- `npm run check` runs every test. The expected result is `fail 0`.
- `npm run smoke` opens the app, uses it and measures the bar. It needs a screen.
- `npm run costs` calculates the price of an hour again, without a connection.
- `node scripts/results.js` calculates OpenSky's medians again from the saved data.

None of these commands calls a paid AI.

## Measure on your PC

Parlécran writes the length of each step to a file on your PC. The file holds none of your words, texts or pictures, and it isn't sent.

```powershell
Get-Content "$env:APPDATA\Parlecran\journal\temps.jsonl" -Tail 15
```

To share a result, give your processor, memory, Windows version, the AI you chose and the number of runs.
