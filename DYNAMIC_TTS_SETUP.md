# Dynamic Bengali character voices — setup

## What the app does

1. If a dialogue turn has an exact bundled recording, the app plays that MP3 first.
2. If the text is dynamic or has no exact local recording, the browser sends the speaker and exact displayed text to `/api/tts`.
3. The Express server selects that character's configured ElevenLabs voice, calls ElevenLabs, and returns MP3 audio.
4. The API key stays on the server. It is never included in frontend code or browser requests.
5. If ElevenLabs is not configured, unavailable, or out of credits, the app keeps its dialogue text and animation and does not substitute another character's voice.

## Configure it

1. In the project root, copy `.env.example` to `.env`.
2. In your ElevenLabs account, create an API key with Text to Speech permission.
3. Add the API key to `ELEVENLABS_API_KEY` in `.env`.
4. All four character Voice IDs are already filled in in `.env.example`:
   - Judge Maharaja: `HsKdRKmefrBANqbmd5br`
   - Announcer: `qf9kxUM7vHrthonMJxYv`
   - Bailiff: `HqsvVFM5p2b3OY1w0LN9`
   - Accused: `dc9NZcdbk1RFcYTAUdgS`
5. Add your own ElevenLabs API key to `ELEVENLABS_API_KEY`. Do not share it in chat or commit it to Git.
6. Run `npm install`, then `npm run dev`.
7. Visit `http://localhost:3000/api/tts/status`. It should list all four configured speakers.
8. Test short Bengali lines for each character before running a complete trial. Listen for West Bengal Bengali pronunciation, code-switching, pacing, and voice consistency.

Do not paste your API key into chat, commit it to Git, or expose it in a `VITE_` variable. Keep `.env` private; `.gitignore` already excludes `.env*` while allowing `.env.example`.

## Model choice

The default is `eleven_v3`, because ElevenLabs documents Bengali support for v3 and it offers expressive delivery. It can be changed with `ELEVENLABS_MODEL_ID` after testing your actual voices. Do not assume a model/voice combination is suitable until you audition it with Bengali and Bengali-English sentences.

## Important limitations

- TTS sends the exact text string from the dialogue turn, but no generative speech system can guarantee flawless pronunciation or natural delivery on every sentence. Review generated Bengali audio before publishing.
- Generated speech uses ElevenLabs credits and requires internet access.
- The server caches up to 80 generated clips in memory while it is running. Restarting the server clears this cache.
- The API endpoint has a basic per-IP rate limit and an 1,800-character input limit. For a public production deployment, add stronger user authentication/abuse controls and a persistent cache.
- Deploy the Express server (or a separate secure backend) for dynamic TTS. A static-only hosting service cannot safely hold the ElevenLabs API key.


## Google AI Studio note

You do not need to upload the 63 MP3 files separately if you are using this complete project ZIP: they are already included under `public/audio/`. If you use Google AI Studio to continue editing the project, import/upload this latest complete ZIP as the project source. Add `ELEVENLABS_API_KEY` using the platform Secrets/environment-variable facility for the server runtime; do not paste the secret into prompts or frontend code. The four Voice IDs are identifiers and are already configured in `.env.example`.
