# Short laugh options (under 1 second) for Kevin to choose from.
import numpy as np, soundfile as sf, subprocess
from kokoro_onnx import Kokoro
k = Kokoro('/tmp/tts/kokoro-v1.0.onnx', '/tmp/tts/voices-v1.0.bin'); SR = 24000
def pitch(a, f):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={int(SR*f)},aresample={SR},atempo={1/f:.4f}', '-f', 'f32le', '-'], input=a.astype('float32').tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype='float32').copy()
def trim(a): nz = np.where(np.abs(a) > .01)[0]; return a[nz[0]:nz[-1] + 300] if len(nz) else a
def norm(a, peak=.6): return (a / (np.max(np.abs(a)) + 1e-6) * peak).astype('float32')
def bot(a):
    t = np.arange(len(a)) / SR; d = int(SR * .008); e = np.zeros_like(a); e[d:] = a[:-d]; return .8 * a + .2 * a * np.sin(2 * np.pi * 70 * t) + .2 * e
def fade(a, ms=60): n = int(SR * ms / 1000); a = a.copy(); a[-n:] *= np.linspace(1, 0, n); return a
def save(n, a): sf.write(f'/tmp/aifjob/lo/laugh-option-{n}.wav', fade(norm(a)), SR); print(n, round(len(a) / SR, 2), 's')
jay = trim(pitch(k.create('Hehe!', voice='af_sky', speed=1.15, lang='en-us')[0], 1.18))
bit = trim(bot(k.create('Haha!', voice='am_puck', speed=1.1, lang='en-us')[0]))
save(1, jay)                                                   # 1: Jay giggles "hehe"
save(2, bit)                                                   # 2: Bit says "haha"
both = np.zeros(max(len(jay), len(bit) + int(SR * .12)), 'float32'); both[:len(jay)] += jay; both[int(SR * .12):int(SR * .12) + len(bit)] += bit * .9
save(3, both)                                                  # 3: both together
t = np.arange(int(SR * .11)) / SR                              # 4: robot chuckle beeps (boop-boop-boop, going up)
beeps = np.concatenate([np.concatenate([np.sin(2 * np.pi * f * t) * np.exp(-t * 18), np.zeros(int(SR * .03))]) for f in (660, 880, 1100)])
save(4, beeps)
t = np.arange(int(SR * .5)) / SR                                # 5: soft "ding" sparkle
save(5, sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 7) * g for f, g in ((1568, 1), (2093, .6), (3136, .25))))
