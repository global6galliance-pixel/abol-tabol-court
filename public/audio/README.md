# Abol Tabol Court — Local Character Audio

The 63 original ElevenLabs clips are bundled locally and registered in `manifest.json`.

- `announcer/`: A01–A07, C01–C14, S01–S04
- `judge/`: J01–J22, V01–V04
- `bailiff/`: B01–B06
- `defendant/`: D01–D06

The manifest keys match each dialogue template's `voiceAssetId`. The playback engine only plays a prerecorded clip when the turn is fixed and its displayed text exactly matches the recorded template. Dynamic interpolated lines (including user-specific crime details and custom defence text) are not allowed to use a mismatched recording.

V01–V03 are retained in the library but intentionally not auto-selected yet. They announce specific sentencing outcomes, while the current verdict engine can produce other outcomes; playing them without an exact outcome match would be misleading.
