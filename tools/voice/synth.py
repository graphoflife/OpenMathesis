"""Records the clips of a script (src/script.ts) with a Piper voice and packs them for the app.

usage: python -I synth.py <script.json> <voice.onnx> <clip-cache-dir> <out-dir>

Runs on the developer's machine only, in its own virtual environment (README.md): Piper is GPL and
is neither a dependency of the repository nor part of the app; the sound it makes is not covered.
Clips are cached by what is said and the settings, so a new run records only what changed.
"""
import hashlib
import json
import os
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

os.environ.setdefault("OMP_NUM_THREADS", "1")
import numpy as np

RATE = 22050
SETTINGS = {"length_scale": 1.05, "noise_scale": 0.4, "noise_w_scale": 0.3}
ENCODER = ["-c:a", "libmp3lame", "-b:a", "24k", "-write_xing", "0", "-id3v2_version", "0"]
# Silence kept around the speech, seconds, and the loudness all clips are brought to.
LEAD, TAIL, RMS = 0.03, 0.08, 0.11
PART_BYTES = 1_000_000

voice = None


def start(model):
    global voice
    import onnxruntime
    from piper_tts import PiperVoice

    make = onnxruntime.InferenceSession

    def single(path, sess_options=None, **kw):
        opts = sess_options or onnxruntime.SessionOptions()
        opts.intra_op_num_threads = 1
        opts.inter_op_num_threads = 1
        return make(path, sess_options=opts, **kw)

    onnxruntime.InferenceSession = single
    voice = PiperVoice.load(model)


def record(job):
    say, path = job
    from piper_tts import SynthesisConfig

    audio = np.concatenate([c.audio_float_array for c in voice.synthesize(say, SynthesisConfig(**SETTINGS))])
    loud = np.where(np.abs(audio) > 0.012)[0]
    if not len(loud):
        raise ValueError(f"silent: {say!r}")
    audio = audio[max(0, loud[0] - int(LEAD * RATE)) : loud[-1] + int(TAIL * RATE)]
    fade = min(len(audio) // 4, int(0.02 * RATE))
    audio[-fade:] *= np.linspace(1, 0, fade)
    audio = np.clip(audio * min(RMS / np.sqrt(np.mean(audio**2)), 0.97 / np.abs(audio).max()), -1, 1)
    tmp = f"{path}.{os.getpid()}.tmp"
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "-",
         "-map_metadata", "-1", *ENCODER, "-f", "mp3", tmp],
        input=(audio * 32767).astype("<i2").tobytes(), check=True,
    )
    os.replace(tmp, path)
    return len(audio) / RATE


def main():
    script_path, model, cache, out = sys.argv[1:]
    script = json.loads(Path(script_path).read_text())
    Path(cache).mkdir(parents=True, exist_ok=True)
    salt = json.dumps([Path(model).name, SETTINGS, ENCODER, LEAD, TAIL, RMS])
    files = [
        Path(cache, hashlib.sha256(f"{salt}|{say}".encode()).hexdigest()[:24] + ".mp3")
        for _, say in script["clips"]
    ]
    todo = [(say, str(f)) for (_, say), f in zip(script["clips"], files) if not f.exists()]
    todo = list({path: (say, path) for say, path in todo}.values())
    print(f"{len(todo)} of {len(files)} clips to record", flush=True)
    seconds = 0.0
    if todo:
        with ProcessPoolExecutor(max(1, (os.cpu_count() or 2) - 2), initializer=start, initargs=(model,)) as pool:
            for i, s in enumerate(pool.map(record, todo, chunksize=8), 1):
                seconds += s
                if i % 1000 == 0:
                    print(f"{i} recorded, {seconds / 60:.0f} min of speech", flush=True)

    dest = Path(out)
    dest.mkdir(parents=True, exist_ok=True)
    for old in dest.glob("part-*.mp3"):
        old.unlink()
    parts, sizes, buffer = [0], [], b""
    for i, f in enumerate(files):
        data = f.read_bytes()
        if buffer and len(buffer) + len(data) > PART_BYTES:
            (dest / f"part-{len(parts) - 1:03}.mp3").write_bytes(buffer)
            parts.append(i)
            buffer = b""
        buffer += data
        sizes.append(len(data))
    (dest / f"part-{len(parts) - 1:03}.mp3").write_bytes(buffer)
    index = {
        "lang": script["lang"],
        "voice": "Piper nl_NL-pim-medium (OHF-Voice/voice-datasets, speaker Pim)",
        "license": "CC0-1.0",
        "joins": script["joins"],
        "phrases": [key for key, _ in script["clips"]],
        "bytes": sizes,
        "parts": parts,
    }
    (dest / "index.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"{len(parts)} parts, {sum(sizes) / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
