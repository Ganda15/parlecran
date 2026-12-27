# Parlécran

**Talk to your computer, in French or English.** Parlécran listens, sees your screen, answers with a natural voice, and can click, type, scroll and open your apps. The name joins *parle* (speak) and *écran* (screen).

[Version française](README.md) · [Security](SECURITY.md)

> **Trial version 0.1.2**, based on [OpenSky 0.9.18](https://github.com/saadkamal/opensky/tree/v0.9.18) by Saad Kamal and the OpenSky contributors, under the [MIT license](LICENSE). It is not an official OpenSky version and its author doesn't support it.

## What it adds to OpenSky

- A French interface. To change it, open **Réglages > Plus > Langue de l'application** and pick English, Tamil, Korean or Chinese.
- French commands that run at once without an AI.
- Gemini's natural voice, "Look at screen 2", and opening any installed app by name.
- Reports and lessons saved as Markdown, and a memory file you can edit. Both need Gemini.

## Install

You need [Node.js](https://nodejs.org/) 22.13 or later.

- **Windows:** download the ZIP from **Code**, extract it, and double-click `Demarrer.cmd`. Later, use the **Parlecran** icon on the desktop.
- **Mac, not tried on a real Mac yet:** right-click `Demarrer.command` and choose **Open**. In the permission lists, the app can be called **Electron**.
- **Phones and tablets:** not supported.

Press **Ctrl + Space** to show the bar.

## Add Gemini

1. Create your own key in [Google AI Studio](https://aistudio.google.com/api-keys). Never share it.
2. In the welcome screen, choose the API key option and paste it.
3. Choose the Gemini **Live** model, then click the microphone in the bar.

While the microphone is open, your voice and screen go to Google. If billing is on, that whole time is charged. In the EEA, Switzerland and the UK, read [Google's terms](https://ai.google.dev/gemini-api/terms) before you offer this to other people.

*Google and Gemini are trademarks of Google LLC. Parlécran is not affiliated with Google, OpenAI or Anthropic.*
