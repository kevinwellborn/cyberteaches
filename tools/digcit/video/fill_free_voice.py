# Voice the lines that have no ElevenLabs clip with free Kokoro voice B (Kevin 2026-12-19), saved under the same file names make.py looks for.
import sys, json, os, hashlib, subprocess, glob
LS=sys.argv[1:]; sys.argv=['x']; sys.path.insert(0,'/home/user/cyberteaches/tools/digcit/video')
import make as M, numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/tts/kokoro-v1.0.onnx','/tmp/tts/voices-v1.0.bin')
VJ=json.load(open('/tmp/el2/1.1/voices.json'))
def light_bot(a):
    t=np.arange(len(a))/M.SR; d=int(M.SR*.008); e=np.zeros_like(a); e[d:]=a[:-d]
    y=.8*a+.2*a*np.sin(2*np.pi*70*t)+.2*e; return y.astype('float32')
def rms(a): return float(np.sqrt(np.mean(a**2)))
# target loudness = median RMS of existing ElevenLabs clips per speaker
tgt={}
for w in ('kid','helper'):
    vals=[]
    for f in sorted(glob.glob(f'/tmp/el2/2.1/{w}-*.mp3'))[:8]:
        p=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ar',str(M.SR),'-ac','1','-'],capture_output=True,check=True)
        a=np.frombuffer(p.stdout,dtype='float32'); a=a[np.abs(a)>.01]; vals.append(rms(a))
    tgt[w]=float(np.median(vals))
print('target rms',tgt)
n=0
print('lessons',LS)
for L in LS:
    d=f'/tmp/el2/{L}'; os.makedirs(d,exist_ok=True)
    if not os.path.exists(f'{d}/voices.json'): json.dump(VJ,open(f'{d}/voices.json','w'))
    for l in json.load(open(f'/home/user/cyberteaches/tools/digcit/video/lines/{L}.json')):
        w,t=l['who'],l['text']; f=f"{d}/{w}-"+hashlib.md5((VJ[w]['id']+'|'+t).encode()).hexdigest()[:12]+'.mp3'
        if os.path.exists(f): continue
        if w=='kid': a,sr=k.create(t,voice='af_sky',speed=1.0,lang='en-us'); a=M.pitch(a,1.18)
        else: a,sr=k.create(t,voice='am_puck',speed=.95,lang='en-us'); a=light_bot(a)
        nz=np.abs(a)>.01; a=a*(tgt[w]/(rms(a[nz]) or 1)); a=np.clip(a,-.98,.98).astype('float32')
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(M.SR),'-ac','1','-i','-','-b:a','160k',f],input=a.tobytes(),check=True); n+=1
print('made',n)
