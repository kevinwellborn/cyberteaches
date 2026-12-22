"""Voice AP CSP video lines with Kevin's own cloned voice (local Chatterbox model on Kevin's Mac, free).

Run on the Mac (loads the model once, then voices every line):
  "$HOME/Documents/Apps & Websites/wellbornpress-site/youtube/voice-clone/.venv-tts/bin/python" kevin_voice.py lines/6.1.json out/6.1
Writes out/6.1/bNNN.wav (one per line, same numbering classic.py expects). Skips lines already done.
Same method as voice-clone/say.py: Whisper checks each sentence and retries up to 4 times if words are missing.
"""
import os, re, sys, gc, json, subprocess, tempfile, difflib

VC = os.path.expanduser("~/Documents/Apps & Websites/wellbornpress-site/youtube/voice-clone")
src, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)
lines = json.load(open(src))

import torch, torchaudio, mlx_whisper
from chatterbox.tts import ChatterboxTTS
from num2words import num2words

dev = "mps" if torch.backends.mps.is_available() else "cpu"
model = ChatterboxTTS.from_local(os.path.join(VC, "model"), device=dev)
REF = os.path.join(VC, "model", "ref_eleven.wav")
work = tempfile.mkdtemp(prefix="kv_")


def speakable(t):
    t = re.sub(r"(\d+)\.(\d+)", lambda m: f"{num2words(int(m.group(1)))} point {num2words(int(m.group(2)))}", t)
    return re.sub(r"\d+", lambda m: num2words(int(m.group())), t)


def norm(t):
    return re.sub(r"[^a-z0-9 ]", "", speakable(t).lower().replace("-", " ")).split()


def silence(sec):
    p = os.path.join(work, f"sil{int(sec * 1000)}.wav")
    if not os.path.exists(p):
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono",
                        "-t", str(sec), p], check=True)
    return p


MAX = int(os.environ.get("KV_MAX", "10"))  # lines per process; memory grows, so run.sh restarts us
done_now = 0
for ln in lines:
    out = os.path.join(outdir, f"b{ln['n']:03d}.wav")
    if os.path.exists(out):
        continue
    if done_now >= MAX:
        print("RESTART", flush=True); sys.exit(3)
    done_now += 1
    sents = [s for s in re.split(r"(?<=[.!?])\s+", " ".join(speakable(ln["text"]).split())) if s]
    parts = []
    for si, s in enumerate(sents):
        if si:
            parts.append(silence(0.25))
        best = (-1, None)
        for tr in range(4):
            w = model.generate(s, audio_prompt_path=REF, exaggeration=0.5, cfg_weight=0.5)
            tmp = os.path.join(work, f"l{ln['n']}_{si}_{tr}.wav")
            torchaudio.save(tmp, w.cpu(), model.sr)
            del w; gc.collect()
            if dev == "mps":
                torch.mps.empty_cache()
            heard = mlx_whisper.transcribe(tmp, path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="en")["text"]
            try:
                import mlx.core as mx
                (getattr(mx, "clear_cache", None) or mx.metal.clear_cache)()
            except Exception:
                pass
            score = difflib.SequenceMatcher(None, norm(s), norm(heard)).ratio()
            if score > best[0]:
                best = (score, tmp)
            if score >= 0.85:
                break
        clean = best[1][:-4] + "_c.wav"
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", best[1], "-ac", "1", "-ar", "48000", "-af",
                        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,"
                        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse", clean],
                       check=True)
        parts.append(clean)
        print(f"[{ln['n']}.{si}] {best[0]:.2f}  {s[:60]}", flush=True)
    lst = os.path.join(work, "list.txt")
    with open(lst, "w") as f:
        for p in parts:
            f.write(f"file '{p}'\n")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst,
                    "-c:a", "pcm_s16le", out + ".tmp.wav"], check=True)
    os.replace(out + ".tmp.wav", out)
print("DONE", outdir)
