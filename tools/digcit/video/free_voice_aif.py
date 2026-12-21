# Free Kokoro "voice B" clips (Kevin OK'd 2026-12-20 as the ElevenLabs fallback), same file names eleven.js writes.
import sys, json, os, hashlib, subprocess
sys.path.insert(0, '/home/user/cyberteaches/tools/digcit/video'); L = sys.argv[1]; out = sys.argv[2]; sys.argv = ['x']
import make as M, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro('/tmp/tts/kokoro-v1.0.onnx', '/tmp/tts/voices-v1.0.bin')
VJ = {'kid': {'id': '6u6JbqKdaQy89ENzLSju'}, 'helper': {'id': 'xZOJqW4KGiIUDbmeUtiQ'}}
os.makedirs(out, exist_ok=True); json.dump(VJ, open(f'{out}/voices.json', 'w'))
def light_bot(a):
    t = np.arange(len(a)) / M.SR; d = int(M.SR * .008); e = np.zeros_like(a); e[d:] = a[:-d]
    return (.8 * a + .2 * a * np.sin(2 * np.pi * 70 * t) + .2 * e).astype('float32')
n = 0
for l in json.load(open(f'/home/user/cyberteaches/tools/digcit/video/lines/{L}.json')):
    w, t = l['who'], l['text']; f = f"{out}/{w}-" + hashlib.md5((VJ[w]['id'] + '|' + t).encode()).hexdigest()[:12] + '.mp3'
    if os.path.exists(f): continue
    if w == 'kid': a, sr = k.create(t, voice='af_sky', speed=1.0, lang='en-us'); a = M.pitch(a, 1.18)
    else: a, sr = k.create(t, voice='am_puck', speed=.95, lang='en-us'); a = light_bot(a)
    nz = np.abs(a) > .01; a = a * (.09 / (float(np.sqrt(np.mean(a[nz] ** 2))) or 1)); a = np.clip(a, -.98, .98).astype('float32')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(M.SR), '-ac', '1', '-i', '-', '-b:a', '160k', f], input=a.tobytes(), check=True); n += 1
print('made', n)
