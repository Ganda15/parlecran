[← Parlécran](../README.md) · [Français](#parlécran-sur-mac) · [English](#parlécran-on-a-mac)

# Parlécran sur Mac

**Pas encore essayé sur un vrai Mac.** Le démarrage et la création de l'application sont testés avec un Mac simulé. Votre essai compte : [racontez-le ici](../CONTRIBUTING.md).

Il faut macOS 13 ou plus, et [Node.js](https://nodejs.org/) 22.13 ou plus.

## Installer

1. Sur la page du projet, cliquez sur **Code**, puis **Download ZIP**. Si le ZIP ne s'ouvre pas tout seul, double-cliquez dessus.
2. Si OpenSky ou Skydive est ouvert, quittez-le : ils utilisent aussi **Ctrl + Espace** au départ. Vous pourrez choisir un autre raccourci dans les réglages de Parlécran.
3. Ouvrez l'application **Terminal** : touches **Commande + Espace**, tapez `Terminal`, puis **Entrée**.
4. Tapez `bash`, puis un espace. Faites glisser le fichier `Demarrer-Mac.command` dans la fenêtre de Terminal, puis appuyez sur **Entrée**.
5. Si macOS demande l'accès au dossier Téléchargements pour Terminal, choisissez **Autoriser**.
6. Attendez. La première fois, comptez plusieurs minutes. La fenêtre affiche `Parlecran est ouvert`.

Ensuite, ouvrez Parlécran avec **Commande + Espace**, en tapant `Parlecran`. Il se trouve dans le dossier **Applications** de votre dossier personnel, et vous pouvez supprimer le dossier téléchargé.

**Sans Terminal :** double-cliquez sur `Demarrer-Mac.command`. macOS le bloque, car il n'est pas signé. Ouvrez **Réglages Système > Confidentialité et sécurité**, descendez jusqu'à **Sécurité**, puis cliquez sur **Ouvrir quand même**. Voir [l'aide d'Apple](https://support.apple.com/102445).

## Les trois autorisations

L'écran d'accueil vous guide. Dans les listes de macOS, l'application s'appelle **Parlecran**.

| Autorisation | Pourquoi |
| --- | --- |
| **Micro** | Vous entendre |
| **Enregistrement de l'écran** | Voir votre écran. Si macOS propose **Quitter et rouvrir**, choisissez-le |
| **Accessibilité** | Cliquer et écrire |

Si macOS demande un accès à **Parlecran Safe Storage** dans le trousseau, c'est là que votre clé API est protégée.

## Ce qui est différent d'un PC Windows

- La reconnaissance vocale et l'IA sur l'ordinateur ne sont pas incluses. Utilisez **Gemini 4 Live**, qui vous entend directement, ou [Ollama](local.md).
- **Ouvrir à la connexion** n'est pas disponible.
- Après une mise à jour du moteur (Electron), macOS redemande les autorisations.

## Mettre à jour

Téléchargez le nouveau ZIP et recommencez les étapes 3 à 6. Vos réglages et votre clé restent.

## Supprimer

1. Quittez Parlécran.
2. Mettez à la corbeille `Applications/Parlecran.app`, dans votre dossier personnel.
3. Dans le Finder, menu **Aller > Aller au dossier**, ouvrez `~/Library/Application Support/Parlecran` et supprimez ce dossier. Il contient vos réglages et votre clé.
4. Retirez **Parlecran** des trois listes dans **Confidentialité et sécurité**.

## Si ça ne marche pas

Copiez le texte de la fenêtre de Terminal. Vérifiez qu'il ne contient rien de privé, puis utilisez [le formulaire](../CONTRIBUTING.md). Si le message parle de `codesign`, tapez ceci dans Terminal, acceptez l'installation, puis recommencez :

```bash
xcode-select --install
```

---

# Parlécran on a Mac

**Not tried on a real Mac yet.** Starting and making the app are tested with a simulated Mac. Your test matters: [tell us here](../CONTRIBUTING.md#english).

You need macOS 13 or later, and [Node.js](https://nodejs.org/) 22.13 or later.

## Install

1. On the project page, click **Code**, then **Download ZIP**. If the ZIP doesn't open by itself, double-click it.
2. If OpenSky or Skydive is open, quit it. They also start with **Ctrl + Space**. You can choose another shortcut in Parlécran's settings.
3. Open the **Terminal** app: press **Command + Space**, type `Terminal`, then press **Enter**.
4. Type `bash` and a space. Drag the file `Demarrer-Mac.command` into the Terminal window, then press **Enter**.
5. If macOS asks whether Terminal may use the Downloads folder, choose **Allow**.
6. Wait. The first time takes several minutes. The window shows `Parlecran is open`.

After that, open Parlécran with **Command + Space** and type `Parlecran`. It is in the **Applications** folder inside your home folder, and you can delete the downloaded folder.

**Without Terminal:** double-click `Demarrer-Mac.command`. macOS blocks it, because it isn't signed. Open **System Settings > Privacy & Security**, scroll to **Security**, and click **Open Anyway**. See [Apple's help](https://support.apple.com/102445).

The app starts in French. For English, open **Réglages > Langues** and click **English**.

## The three permissions

The welcome screen guides you. In the macOS lists, the app is called **Parlecran**.

| Permission | Why |
| --- | --- |
| **Microphone** | To hear you |
| **Screen Recording** | To see your screen. If macOS offers **Quit & Reopen**, choose it |
| **Accessibility** | To click and type |

If macOS asks for access to **Parlecran Safe Storage** in the keychain, that is where your API key is protected.

## What differs from a Windows PC

- Speech recognition and AI on the computer aren't included. Use **Gemini 4 Live**, which hears you directly, or [Ollama](local.md).
- **Open at login** isn't available.
- After an update of the engine (Electron), macOS asks for the permissions again.

## Update

Download the new ZIP and repeat steps 3 to 6. Your settings and your key stay.

## Remove

1. Quit Parlécran.
2. Move `Applications/Parlecran.app`, in your home folder, to the Trash.
3. In Finder, choose **Go > Go to Folder**, open `~/Library/Application Support/Parlecran` and delete that folder. It holds your settings and your key.
4. Remove **Parlecran** from the three lists in **Privacy & Security**.

## If it doesn't work

Copy the text in the Terminal window. Check that it contains nothing private, then use [the form](../CONTRIBUTING.md#english). If the message mentions `codesign`, type this in Terminal, accept the installation, then start again:

```bash
xcode-select --install
```
