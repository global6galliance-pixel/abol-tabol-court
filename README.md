<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/59ad1762-c00f-40c5-ac09-9193c777ec62

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


## Recorded character audio

The project bundles 63 ElevenLabs MP3 clips under `public/audio/` and maps them through `public/audio/manifest.json`. Fixed courtroom lines use the exact matching recording. Dynamic or unmatched lines are caption-only; browser speech synthesis is intentionally not used as a substitute. See [AUDIO_INTEGRATION_NOTES.md](./AUDIO_INTEGRATION_NOTES.md) for the clip map and known limitations.


## Dynamic character voices (ElevenLabs)

The app uses bundled MP3s first for exact recorded lines. When a dialogue line is dynamic or has no matching local recording, the server can generate speech using the configured ElevenLabs voice for that character. The API key is read only by the server and is never sent to the browser.

1. Copy `.env.example` to `.env`.
2. Set `ELEVENLABS_API_KEY` and the four character voice IDs (`ELEVENLABS_VOICE_ID_JUDGE`, `..._ANNOUNCER`, `..._BAILIFF`, `..._DEFENDANT`).
3. Keep `.env` out of Git; never use a `VITE_` prefix for secrets.
4. Run `npm install`, then `npm run dev`.
5. Open `http://localhost:3000`. Check `http://localhost:3000/api/tts/status` to confirm which character voices are configured.

The default dynamic model is `eleven_v3`, which supports Bengali. Generated speech uses credits and requires an internet connection. If the API is unavailable or unconfigured, the app keeps the dialogue captions and animations and does not substitute a different voice.

For production, build with `npm run build`, configure the same environment variables on your Node hosting service, and run `npm start`. A static-only host cannot keep the ElevenLabs API key secret; deploy the Express server or a separate secure backend.


### ElevenLabs voice configuration

The Announcer voice ID is prefilled in `.env.example` (`qf9kxUM7vHrthonMJxYv`). Add your Judge, Bailiff, and Defendant voice IDs and your private API key to `.env`. Do not commit `.env`.
