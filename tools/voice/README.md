# Recorded voice for a language pack

Makes the Dutch recordings in `packs/nl-de/voice/nl-NL/` (design: docs/architecture/dutch.md 5).
Needed again only when the Dutch texts change; the pack's test `voice.test.ts` says so.

Piper (GPL-3.0) runs only here, on the developer's machine, in its own environment outside the
repository. It is not a dependency and no part of it is in the app: the app contains the sound only.
The voice "Pim" is CC0, and so is the voice it was trained from (model cards of
`nl_NL-pim-medium` and `nl_BE-rdh-medium` in huggingface.co/rhasspy/piper-voices, 2026-12-22).

Once, in `~/.local/share/openmathesis-voice` (needs Python 3 and ffmpeg):

```bash
V=~/.local/share/openmathesis-voice; mkdir -p $V/pim
python3 -m venv --without-pip $V/venv
python3 -m pip --python $V/venv/bin/python install --only-binary :all: piper-tts==1.9.2
B=https://huggingface.co/rhasspy/piper-voices/resolve/main/nl/nl_NL/pim/medium
curl -Lf -o $V/pim/nl_NL-pim-medium.onnx $B/nl_NL-pim-medium.onnx
curl -Lf -o $V/pim/nl_NL-pim-medium.onnx.json $B/nl_NL-pim-medium.onnx.json
```

SHA-256 of the model: `1e1ed370c3b60ca734e525bdcd1f05f71b42bfb0a15693f1e89c012d72052d2a`.

Then, after a change of the texts (about 20 minutes the first time, later only the new clips):

```bash
node tools/voice/src/script.ts $V/script.json
$V/venv/bin/python -I tools/voice/synth.py $V/script.json $V/pim/nl_NL-pim-medium.onnx $V/clips packs/nl-de/voice/nl-NL
```

- `src/phrases.ts` collects every marked Dutch phrase the app may read aloud by sampling all
  generators, and turns signs into pauses. Phrases with a gap are left out.
- `synth.py` records each phrase, trims the silence, brings all to one loudness, and packs the MP3
  clips (24 kbit/s, 22 kHz, mono) into parts of 1 MB with an `index.json`.
- Commit the result sparingly: the parts change completely and stay in the git history.
