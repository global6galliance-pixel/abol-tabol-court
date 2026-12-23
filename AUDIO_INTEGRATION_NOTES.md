# Audio integration notes

## Included
- 63 individual MP3 recordings copied into `public/audio/` (the replacement single-line C04 is used; the old full C04 recording is excluded).
- `public/audio/manifest.json` maps all 63 stable voice asset IDs to local MP3 URLs.
- `src/dialogue/recordedDialogue.ts` contains the exact Bengali text paired with each recording.
- Court entry, announcement, category charge, defence reaction, jury transition and verdict stages now draw their fixed spoken lines from the recorded dialogue library.
- The 14 crime categories map C01–C14 to their corresponding category announcement and J09–J22 judge response.
- Procrastination has its own recorded C10/J18 category mapping.

## Exact-match safeguards
- The `createTurn` guard remains in place: a recording is eligible only when the displayed text is identical to the fixed template text and the line is not dynamically interpolated.
- The judge's category charge line is no longer modified by appending related-charge prose. Additional indictment counts remain represented in the case/charge UI so the J09–J22 recording stays an exact match.
- Browser speech synthesis is disabled as an automatic fallback. If a line is dynamic or has no matching bundled recording, the app can request ElevenLabs TTS through the secure Express backend using the configured voice ID for that character. If TTS is unavailable or not configured, the app presents the caption/puppet animation silently rather than speaking a different sentence or voice.
- The custom free-text defence remains visible as text but is not read aloud by a mismatched recording.

## Reserved verdict recordings
- V04 is the generic guilty-verdict line used in the verdict sequence.
- V01, V02 and V03 remain in the manifest but are not automatically selected because they describe three specific sentencing outcomes, while the current verdict engine can produce other punishments. They should only be enabled after the verdict rules are deliberately mapped to those exact outcomes.

## Runtime and offline behaviour
- The MP3 files and manifest are served from the same application origin. Recorded lines do not consume TTS credits. Dynamic/unrecorded lines use the optional ElevenLabs server proxy and require internet access and credits.
- This source package contains the audio assets, but the app still needs to be served from a local development/preview server or deployed host. A fully disconnected venue setup should use the local build on the presentation machine and be tested with the network disabled.

## Verification limitation
- All 63 files were checked for presence, non-zero size, MP3 container readability, and duration using `ffprobe`.
- The replacement C04 was separately listened to and checked against its intended sentence. The other 62 clips have not all been individually listened to or transcribed, so this integration confirms the code-to-file mapping and file integrity, not perfect word-for-word acoustic content for every clip. A final human playback pass is still required before presentation.
- All 50 existing Node test cases passed after transpiling the TypeScript test/runtime modules into a temporary test harness (with a stub for the visual-only CourtArtwork asset import). TypeScript/TSX syntax parsing completed successfully for all 51 source files. A full Vite production build could not be completed because dependency installation timed out in this environment.


## Dynamic ElevenLabs TTS addition

- Added `server/index.ts`, an Express server that keeps the ElevenLabs API key server-side, maps the four character IDs to environment-configured voice IDs, validates text and speaker, applies a basic per-IP rate limit, and caches up to 80 generated clips in memory.
- Added `/api/tts/status` for a safe configuration check and `/api/tts` for MP3 generation.
- The frontend requests TTS only after it has no exact local recording for the turn. The exact turn text is sent unchanged.
- Default model: `eleven_v3` (Bengali support documented by ElevenLabs). Actual pronunciation and voice consistency still require auditioning with the user's selected voices.
- See `DYNAMIC_TTS_SETUP.md` for setup, secret handling, and testing.
- Dynamic TTS cannot be tested until the user supplies the API key and four saved voice IDs in their own local `.env` file. No secrets are included in this ZIP.
