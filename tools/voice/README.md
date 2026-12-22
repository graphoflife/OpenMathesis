# Recorded voice for a language pack

Makes the Dutch recordings in `packs/nl-de/voice/nl-NL/` (design: docs/architecture/dutch.md 5).
Needed again only when the Dutch texts change; the pack's test `voice.test.ts` says so.

Piper (GPL-3.0) runs only here, on the developer's machine, in its own environment outside the
repository. It is not a dependency and no part of it is in the app: the app contains the sound only.
The voice "Ronnie" is CC0, and so is the voice it was trained from (model cards of
`nl_NL-ronnie-medium` and `nl_BE-rdh-medium` in huggingface.co/rhasspy/piper-voices, 2026-12-22).

Once, in `~/.local/share/openmathesis-voice` (needs Python 3 and ffmpeg):

```bash
V=~/.local/share/openmathesis-voice; mkdir -p $V/ronnie
python3 -m venv --without-pip $V/venv
python3 -m pip --python $V/venv/bin/python install --only-binary :all: piper-tts==1.9.2
B=https://huggingface.co/rhasspy/piper-voices/resolve/main/nl/nl_NL/ronnie/medium
curl -Lf -o $V/ronnie/nl_NL-ronnie-medium.onnx $B/nl_NL-ronnie-medium.onnx
curl -Lf -o $V/ronnie/nl_NL-ronnie-medium.onnx.json $B/nl_NL-ronnie-medium.onnx.json
```

SHA-256 of the model: `c6b69203247c9ff9aaadf59ec51147fffb16bb2c2892eb92d5b75d2f9d096622`.

Then, after a change of the texts (about 20 minutes the first time, later only the new clips):

```bash
node tools/voice/src/script.ts $V/script.json
$V/venv/bin/python -I tools/voice/synth.py $V/script.json $V/ronnie/nl_NL-ronnie-medium.onnx $V/clips packs/nl-de/voice/nl-NL
```

- `src/phrases.ts` collects every marked Dutch phrase the app may read aloud by sampling all
  generators, and turns signs into pauses. Phrases with a gap are left out.
- `synth.py` records each phrase, trims the silence, brings all to one loudness, keeps a lossless
  master in `$V/clips`, and packs the clips as Ogg Opus (14 kbit/s) into parts of 1 MB with an
  `index.json`. With the masters there, another compression takes a minute and no new recording.
- Why Opus: measured on 48 clips against the masters, the range of s, sch and g (4–7 kHz) is off by
  6 dB, with MP3 at 24 kbit/s by 18 dB and at 16 kbit/s by 23 dB.
- Commit the result sparingly: the parts change completely and stay in the git history.
