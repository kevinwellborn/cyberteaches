# Original "audience laugh" made from free Kokoro voices (many kids giggling at slightly different times), for after jokes.
import numpy as np, soundfile as sf, random, subprocess, sys
from kokoro_onnx import Kokoro
k = Kokoro('/tmp/tts/kokoro-v1.0.onnx', '/tmp/tts/voices-v1.0.bin'); SR = 24000
def pitch(a, f):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={int(SR*f)},aresample={SR},atempo={1/f:.4f}', '-f', 'f32le', '-'], input=a.astype('float32').tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype='float32').copy()
voices = ['af_sky', 'af_bella', 'af_nicole', 'af_heart', 'am_puck', 'af_nova', 'bf_emma', 'am_echo', 'af_jessica', 'bf_isabella', 'am_adam', 'af_river']
texts = ['Ha ha ha ha!', 'Hahaha!', 'Hee hee hee!', 'Ha ha!', 'Hah hah hah!', 'Heh heh heh!']
for variant in range(3):
    r = random.Random(variant * 17 + 3); mix = np.zeros(int(SR * 2.6), dtype='float32')
    for i, v in enumerate(voices):
        a, _ = k.create(r.choice(texts), voice=v, speed=r.uniform(1.05, 1.3), lang='en-us')
        a = pitch(a, r.uniform(1.15, 1.45)); nz = np.where(np.abs(a) > .01)[0]; a = a[nz[0]:nz[-1]] if len(nz) else a
        a = a / (np.sqrt(np.mean(a ** 2)) + 1e-6) * r.uniform(.03, .07)
        at = int(SR * r.uniform(0, .45)); n = min(len(a), len(mix) - at); mix[at:at + n] += a[:n] * (0.92 if (i % 2) else 1.0)
    # room: short echoes, then fade out
    out = mix.copy()
    for d, g in ((0.031, .35), (0.057, .25), (0.093, .18), (0.141, .12)): s = int(SR * d); out[s:] += mix[:-s] * g
    env = np.ones_like(out); f = int(SR * .7); env[-f:] = np.linspace(1, 0, f); out *= env
    out = out / (np.max(np.abs(out)) + 1e-6) * .55
    sf.write(f'/tmp/aifjob/laugh-{variant}.wav', out, SR)
print('ok')
