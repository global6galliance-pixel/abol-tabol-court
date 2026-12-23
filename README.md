# ABOL TABOL COURT

### The Supreme Court of Nonsense

**আপনার ছোট্ট অপরাধ, আমাদের বিশাল বিচার!**\
*Your little crime. Our enormous judgement.*

ABOL TABOL COURT is an interactive Bengali comedy courtroom game where
ordinary everyday actions are transformed into wonderfully ridiculous
legal cases. Enter a harmless "crime", face the court, hear the
arguments, and receive a suitably absurd verdict.

## 🔗 Project Links

-   **Live website:** https://abol-tabol-court.onrender.com/
-   **GitHub repository:**
    https://github.com/global6galliance-pixel/abol-tabol-court

> The live version is hosted on Render's free web-service plan. Free
> services may spin down after a period of inactivity, so the first
> visit after inactivity can take a little longer while the service
> wakes up.

## 🎭 The Courtroom

Welcome to a fictional Bengali royal courtroom: **The Supreme Court of
Nonsense --- Calcutta Bench**.

The court features four characters:

-   **Judge Maharaja** --- the grumpy, grand authority presiding over
    the court.
-   **Announcer** --- introduces proceedings and keeps the courtroom
    moving.
-   **Bailiff** --- maintains order and handles courtroom formalities.
-   **Accused / Defendant** --- the unfortunate person facing the
    court's ridiculous allegations.

Players can submit their own everyday "crimes" or choose from examples.
The court processes the case and presents a humorous outcome.

## ✨ Features

-   **Interactive courtroom experience** with a theatrical
    four-character stage.
-   **Dynamic crime processing** that turns user-submitted situations
    into courtroom cases.
-   **Multiple verdict outcomes**, including guilty, mercy, acquittal
    and investigation-style outcomes, depending on the case.
-   **Animated character puppets** and character reactions.
-   **Character dialogue and voice playback**, combining prepared audio
    with dynamically generated speech where required.
-   **ElevenLabs text-to-speech integration** for dynamic dialogue.
-   **Background music and sound effects**, with audio controls.
-   **Hall of Shame** and **Statute Book** sections.
-   **Verdict certificate** reflecting the outcome of the trial.

## 🧰 Technology

The project uses:

-   React
-   TypeScript
-   Vite
-   Node.js
-   Express
-   ElevenLabs Text-to-Speech API
-   Google GenAI integration
-   HTML and CSS

## 🗣️ Audio and Voice System

The courtroom uses character-specific prerecorded audio for prepared
dialogue, alongside ElevenLabs-generated speech for supported dynamic
dialogue.

The server handles text-to-speech requests so that API credentials are
not exposed in the browser. Keep all API keys private and configure them
as server-side environment variables.

## 🚀 Run Locally

### Prerequisites

-   Node.js and npm
-   Git
-   API credentials required by the integrations you intend to use

### 1. Clone the repository

``` bash
git clone https://github.com/global6galliance-pixel/abol-tabol-court.git
cd abol-tabol-court
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. Add the required keys using
the variable names below:

``` env
ELEVENLABS_API_KEY_MAIN=
ELEVENLABS_API_KEY_ANNOUNCER=

ELEVENLABS_VOICE_ID_JUDGE=
ELEVENLABS_VOICE_ID_ANNOUNCER=
ELEVENLABS_VOICE_ID_BAILIFF=
ELEVENLABS_VOICE_ID_DEFENDANT=

ELEVENLABS_MODEL_ID=
```

Set each value using your own API credentials and voice configuration.
If your current project configuration requires a Google GenAI API key,
add that variable using the exact name expected by the application code.

**Important:** Never commit `.env` or publish API keys. The repository's
`.gitignore` should keep environment files out of Git.

### 4. Start the development server

``` bash
npm run dev
```

Open the local address printed in the terminal.

### 5. Create a production build

``` bash
npm run build
```

### 6. Run in production mode

``` bash
npm run start
```

The server uses the `PORT` environment variable when provided by the
hosting platform.

## ☁️ Deployment

The live application is deployed on **Render** and connected to this
GitHub repository.

When automatic deployment is enabled, pushing a new commit to the
connected deployment branch (currently intended to be `main`) triggers a
new deployment.

Typical update workflow:

``` bash
git add .
git commit -m "Describe your changes"
git push
```

After pushing, check the Render deployment events and logs to confirm
that the build and deployment completed successfully.

## 🔐 Security Notes

-   Do not commit `.env` files, API keys, tokens, or other secrets.
-   Configure production secrets in the hosting provider's
    environment-variable settings.
-   Do not place private API credentials in frontend code.
-   Use your own API accounts and comply with the relevant providers'
    terms and usage limits.

## 🎮 Try the Court

Visit the live experience:

**https://abol-tabol-court.onrender.com/**

Enter the courtroom, submit a perfectly ordinary offence, and let the
Supreme Court of Nonsense decide your fate.

------------------------------------------------------------------------

**ABOL TABOL COURT · Supreme Court of Nonsense · Calcutta Bench**

*Analyze nothing. Judge everything.*
