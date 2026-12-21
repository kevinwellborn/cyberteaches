"""AP CSP Classroom Edition lesson videos in the classic CyberTeaches style: dark slides that build one step per narration
beat, an exam-question countdown, a recap and an end card. No book plug (Classroom Edition). The opening title card is the
video's thumbnail, so no separate thumbnail file is needed (Kevin 2026-12-21).

  python3 classic.py <lesson> lines                 -> lines/<lesson>.json (every narration beat, for a voice tool)
  python3 classic.py <lesson> voice-free            -> audio/<lesson>/bNNN.wav with the free Kokoro voice (needs /tmp/tts)
  python3 classic.py <lesson> render [--audio DIR]  -> out/AP-CSP-<lesson>-<Title>.mp4 + .srt
Audio files are named b000.wav (or .mp3) ... in the order of lines/<lesson>.json, so another voice can replace them.
"""
import json, os, re, sys, subprocess, glob
from PIL import Image, ImageDraw, ImageFont
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
W, H, SR = 1920, 1080, 24000
BG, BAR, CARD = (12, 23, 48), (7, 15, 38), (19, 33, 72)
CYAN, YEL, WHITE, GREY, BODY = (56, 189, 248), (252, 211, 77), (255, 255, 255), (148, 163, 184), (203, 213, 225)
COL = {'blue': (56, 189, 248), 'green': (34, 197, 94), 'orange': (249, 115, 22), 'purple': (168, 85, 247),
       'yellow': (250, 204, 21), 'red': (239, 68, 68)}
FD = '/usr/share/fonts/truetype/liberation/'
def F(size, bold=False, mono=False):
    n = ('LiberationMono-' if mono else 'LiberationSans-') + ('Bold' if bold else 'Regular') + '.ttf'
    return ImageFont.truetype(FD + n, size)

def wrap(d, text, f, width):
    out, line = [], ''
    for w in text.split():
        t = (line + ' ' + w).strip()
        if d.textlength(t, font=f) <= width or not line: line = t
        else: out.append(line); line = w
    if line: out.append(line)
    return out

def text_block(d, x, y, text, f, width, fill, gap=1.25):
    for ln in wrap(d, text, f, width):
        d.text((x, y), ln, font=f, fill=fill); y += int(f.size * gap)
    return y

class Slide:
    def __init__(self, L):
        self.L = L
    def base(self):
        im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, W, 66], fill=BAR)
        d.text((40, 33), f'AP CSP · UNIT {self.L["unit"]} · LESSON {self.L["num"].split(".")[1]}', font=F(26, True), fill=CYAN, anchor='lm')
        d.text((W - 40, 33), self.L['title'], font=F(26), fill=GREY, anchor='rm')
        d.text((40, H - 32), f'AP CSP · Unit {self.L["unit"]} Lesson {self.L["num"].split(".")[1]}', font=F(24), fill=(100, 116, 139), anchor='lm')
        return im, d

    def card(self, d, box, c, label=None, title=None, body=None, ts=34, bs=27):
        x0, y0, x1, y1 = box; col = COL.get(c.get('color', 'blue'), CYAN)
        d.rounded_rectangle(box, 14, fill=CARD, outline=col, width=3); d.rectangle([x0 + 3, y0 + 16, x0 + 9, y1 - 16], fill=col)
        y = y0 + 22; w = x1 - x0 - 64
        if label: d.text((x0 + 34, y), label, font=F(26, True), fill=col); y += 40
        if title: y = text_block(d, x0 + 34, y, title, F(ts, True), w, WHITE, 1.2) + 6
        if body: y = text_block(d, x0 + 34, y, body, F(bs), w, BODY, 1.35)
        return y

    def code(self, d, box, el, stage):
        x0, y0, x1, y1 = box; col = COL.get(el.get('color', 'blue'))
        d.rounded_rectangle(box, 10, fill=(4, 10, 28), outline=col, width=3)
        size = el.get('size', 30); f = F(size, mono=True); y = y0 + 22
        hl = set(); hm = el.get('hl', {})
        for k, v in hm.items():
            if int(k) == stage or (int(k) < stage and False): hl |= set(v)
        if str(stage) not in hm and hm:   # keep the last highlight shown
            prev = [int(k) for k in hm if int(k) <= stage]
            if prev: hl = set(hm[str(max(prev))])
        for i, ln in enumerate(el['lines']):
            if i in hl: d.rectangle([x0 + 8, y - 4, x1 - 8, y + size + 6], fill=(30, 58, 110))
            d.text((x0 + 26, y), ln, font=f, fill=YEL if i in hl else WHITE); y += int(size * 1.45)

    def els(self, d, els, x0, y0, x1, stage, y1=H - 80):
        y = y0
        for el in els:
            if el.get('at', 0) > stage: continue
            t = el['t']
            if t == 'text':
                y = text_block(d, x0, y + 10, el['text'], F(el.get('size', 38), True), x1 - x0, COL.get(el.get('color'), YEL) if el.get('color') != 'white' else WHITE) + 10
            elif t == 'table':
                size = el.get('size', 30); f, fb = F(size), F(size, True); cw = [int((x1 - x0) * c) for c in el['colw']]; rh = int(size * 2.2)
                d.rounded_rectangle([x0, y, x1, y + rh], 8, fill=(30, 58, 110)); xx = x0
                for k, hd in enumerate(el['headers']): d.text((xx + 20, y + rh / 2), hd, font=fb, fill=YEL, anchor='lm'); xx += cw[k]
                y += rh
                for r, row in enumerate(el['rows']):
                    if el.get('rows_at', [0] * len(el['rows']))[r] > stage: continue
                    d.rectangle([x0, y, x1, y + rh], fill=CARD, outline=(51, 65, 120)); xx = x0
                    for k, c in enumerate(row): d.text((xx + 20, y + rh / 2), c, font=F(size, mono=(k == 0)) if k == 0 else f, fill=WHITE, anchor='lm'); xx += cw[k]
                    y += rh
                y += 24
            elif t == 'card':
                h = self.card_h(d, el, x1 - x0); self.card(d, (x0, y, x1, y + h), el, el.get('label'), el.get('title'), el.get('body')); y += h + 22
            elif t == 'cards':
                cols = el.get('cols', 2); gap = 24; cw = (x1 - x0 - gap * (cols - 1)) // cols; items = el['items']
                rows = [items[i:i + cols] for i in range(0, len(items), cols)]
                for row in rows:
                    h = max(self.card_h(d, it, cw) for it in row)
                    for k, it in enumerate(row):
                        if it.get('at', 0) > stage: continue
                        bx = x0 + k * (cw + gap); self.card(d, (bx, y, bx + cw, y + h), it, it.get('label'), it.get('title'), it.get('body'))
                    y += h + gap
            elif t == 'row':
                items = el['items']; gap = 28; n = len(items)
                ws = [it.get('w', 1 / n) for it in items]; tot = x1 - x0 - gap * (n - 1); x = x0; ymax = y
                hs = [self.card_h(d, it, int(tot * w_)) for it, w_ in zip(items, ws) if it['t'] == 'card']; ch = max(hs) if hs else 0
                for it, w_ in zip(items, ws):
                    cw = int(tot * w_)
                    if it.get('at', 0) <= stage:
                        if it['t'] == 'card': self.card(d, (x, y, x + cw, y + ch), it, it.get('label'), it.get('title'), it.get('body')); ymax = max(ymax, y + ch)
                        elif it['t'] == 'code':
                            hh = int(it.get('size', 30) * 1.45 * len(it['lines'])) + 44; self.code(d, (x, y, x + cw, y + hh), it, stage); ymax = max(ymax, y + hh)
                        elif it['t'] == 'cards':
                            yy = self.els(d, [dict(it, at=0)], x, y, x + cw, stage); ymax = max(ymax, yy)
                    x += cw + gap
                y = ymax + 22
        return y

    def card_h(self, d, c, w):
        h = 44; iw = w - 64
        if c.get('label'): h += 40
        if c.get('title'): h += len(wrap(d, c['title'], F(34, True), iw)) * 41 + 6
        if c.get('body'): h += len(wrap(d, c['body'], F(27), iw)) * 36
        return max(h, 120)

    def heading(self, d, spec):
        x = 60
        if spec.get('tag'):
            tx, tc = spec['tag']; f = F(26, True); tw = d.textlength(tx, font=f) + 40
            d.rounded_rectangle([x, 96, x + tw, 138], 21, fill=COL[tc]); d.text((x + tw / 2, 117), tx, font=f, fill=WHITE, anchor='mm'); x += tw + 22
        d.text((x, 117), spec.get('heading', ''), font=F(54, True), fill=YEL, anchor='lm')
        return 175

    def scene(self, spec, stage, joke=None):
        im, d = self.base(); kind = spec.get('kind')
        if kind == 'goals':
            d.text((60, 117), 'By the end of this video, you can...', font=F(54, True), fill=YEL, anchor='lm')
            items = spec['items']; n = len(items); gap = 30; cw = (W - 120 - gap * (n - 1)) // n
            for i, (code, verb, txt) in enumerate(items):
                if i > stage: continue
                x0 = 60 + i * (cw + gap); col = [COL['blue'], COL['orange'], COL['green'], COL['purple']][i % 4]
                d.rounded_rectangle([x0, 190, x0 + cw, 520], 16, fill=CARD, outline=col, width=3)
                d.text((x0 + cw / 2, 240), code, font=F(24, True), fill=col, anchor='mm')
                d.text((x0 + cw / 2, 295), verb, font=F(50, True), fill=WHITE, anchor='mm')
                yy = 350
                for ln in wrap(d, txt, F(30), cw - 70): d.text((x0 + cw / 2, yy), ln, font=F(30), fill=BODY, anchor='mm'); yy += 40
        elif kind == 'question':
            d.text((60, 117), spec['heading'], font=F(54, True), fill=YEL, anchor='lm')
            d.text((60, 190), spec['prompt'], font=F(36, True), fill=YEL)
            lines = spec.get('lines') or []
            ox = 60
            if lines:
                hh = 44 + 56 * len(lines); d.rounded_rectangle([60, 250, 960, 250 + hh], 10, fill=(4, 10, 28), outline=CYAN, width=3)
                for i, ln in enumerate(lines): d.text((90, 272 + i * 56), ln, font=F(34, mono=True), fill=WHITE)
                ox = 1010
            ow = W - 60 - ox
            for i, o in enumerate(spec['options']):
                y = 250 + i * 92; ok = stage >= 2 and i == spec['answer']; col = COL['green'] if ok else (71, 85, 140)
                d.rounded_rectangle([ox, y, ox + ow, y + 74], 10, fill=CARD, outline=col, width=4 if ok else 2)
                d.text((ox + 24, y + 37), o, font=F(34, ok), fill=COL['green'] if ok else WHITE, anchor='lm')
            if spec.get('_count'):
                d.text((W // 2 if not lines else 510, 760 if lines else 700), f'Pause and decide · {spec["_count"]}', font=F(64, True), fill=YEL, anchor='mm')
            if stage >= 2:
                ys = max(250 + 44 + 56 * len(lines), 250 + 4 * 92) + 30
                for k, (txt, col) in enumerate(zip(spec['explain'], [COL['green'], COL['red'], YEL])):
                    if k > stage - 2: break
                    ys = text_block(d, 60, ys, txt, F(32, True), W - 120, col, 1.3) + 12
        elif kind == 'recap':
            d.text((60, 117), f'Lesson {self.L["num"]} recap', font=F(54, True), fill=YEL, anchor='lm')
            items = spec['items']; cols = 3; gap = 26; cw = (W - 120 - gap * 2) // cols; ch = 230
            cols_c = ['yellow', 'blue', 'orange', 'purple', 'green', 'red']
            show = len(items) if stage >= 1 else len(items) // 2
            for i, (t, b) in enumerate(items[:show]):
                x0 = 60 + (i % cols) * (cw + gap); y0 = 180 + (i // cols) * (ch + gap)
                self.card(d, (x0, y0, x0 + cw, y0 + ch), {'color': cols_c[i % 6]}, None, t, b)
            if stage >= 2:
                d.text((60, 900), spec.get('practice', ''), font=F(36, True), fill=WHITE)
            if stage >= 3:
                d.text((60, 960), 'Next up: ' + self.L['next'], font=F(38, True), fill=YEL)
        else:
            y = self.heading(d, spec)
            if spec.get('sub'): d.text((60, y), spec['sub'], font=F(28), fill=GREY); y += 50
            self.els(d, spec.get('els', []), 60, y + 10, W - 60, stage)
        if joke:
            f1, f2 = F(38, True), F(32)
            bw = max(d.textlength(joke[0], font=f1), d.textlength(joke[1], font=f2)) + 80
            x0 = (W - bw) / 2; y0 = H - 230
            d.rounded_rectangle([x0, y0, x0 + bw, y0 + 140], 18, fill=(46, 32, 90), outline=COL['purple'], width=3)
            d.text((W / 2, y0 + 45), joke[0], font=f1, fill=YEL, anchor='mm'); d.text((W / 2, y0 + 98), joke[1], font=f2, fill=WHITE, anchor='mm')
        return im

    def title(self):
        im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
        for y in range(H):
            k = y / H; d.line([(0, y), (W, y)], fill=(int(8 + 10 * k), int(16 + 14 * k), int(40 + 20 * k)))
        d.text((W / 2, 250), f'AP CSP · UNIT {self.L["unit"]}', font=F(48, True), fill=CYAN, anchor='mm')
        d.text((W / 2, 400), f'Lesson {self.L["num"]}', font=F(150, True), fill=YEL, anchor='mm')
        lines = wrap(d, self.L['title'], F(96, True), W - 300)
        for i, ln in enumerate(lines): d.text((W / 2, 560 + i * 110), ln, font=F(96, True), fill=WHITE, anchor='mm')
        y = 560 + len(lines) * 110 + 30
        f = F(44, True); tw = d.textlength('Classroom Edition', font=f) + 80
        d.rounded_rectangle([W / 2 - tw / 2, y, W / 2 + tw / 2, y + 80], 12, outline=COL['green'], width=4)
        d.text((W / 2, y + 40), 'Classroom Edition', font=f, fill=COL['green'], anchor='mm')
        d.text((W / 2, H - 110), 'CyberTeaches', font=F(56, True), fill=WHITE, anchor='mm')
        return im

    def end(self):
        im, d = self.base(); nx = self.L['next'].split(' · ')
        d.text((W / 2, 470), 'Next: ' + nx[0], font=F(72, True), fill=YEL, anchor='mm')
        if len(nx) > 1: d.text((W / 2, 550), nx[1], font=F(44), fill=WHITE, anchor='mm')
        d.text((W / 2, 860), 'Subscribe to CyberTeaches', font=F(48, True), fill=CYAN, anchor='mm')
        return im

def load(lesson):
    return json.load(open(os.path.join(HERE, 'scenes', lesson + '.json')))

def beats(D):
    return [(si, bi, b) for si, sc in enumerate(D['scenes']) for bi, b in enumerate(sc['beats']) if 'text' in b]

def cmd_lines(lesson):
    D = load(lesson); os.makedirs(os.path.join(HERE, 'lines'), exist_ok=True)
    out = [{'n': i, 'text': b['text']} for i, (_, _, b) in enumerate(beats(D))]
    json.dump(out, open(os.path.join(HERE, 'lines', lesson + '.json'), 'w'), indent=1); print('lines', len(out), sum(len(x['text']) for x in out), 'chars')

def cmd_voice_free(lesson, voice='am_michael', speed=1.0):
    from kokoro_onnx import Kokoro
    k = Kokoro('/tmp/tts/kokoro-v1.0.onnx', '/tmp/tts/voices-v1.0.bin'); D = load(lesson)
    od = os.path.join(HERE, 'audio', lesson); os.makedirs(od, exist_ok=True)
    import soundfile as sf
    for i, (_, _, b) in enumerate(beats(D)):
        fn = os.path.join(od, f'b{i:03d}.wav')
        if os.path.exists(fn): continue
        a, sr = k.create(b['text'], voice=voice, speed=speed, lang='en-us'); sf.write(fn, a, sr)
    print('voiced', od)

def read_audio(fn):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', fn, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype='float32')

def tick():
    t = np.arange(int(SR * 0.08)) / SR; return (0.25 * np.sin(2 * np.pi * 1200 * t) * np.exp(-t * 40)).astype('float32')

def cmd_render(lesson, adir=None):
    D = load(lesson); L = D['lesson']; S = Slide(L); adir = adir or os.path.join(HERE, 'audio', lesson)
    tmp = f'/tmp/classic-{lesson}'; os.makedirs(tmp, exist_ok=True)
    for f in glob.glob(tmp + '/*.png'): os.remove(f)
    segs = []; audio = []; caps = []; t = 0.0; bi_glob = 0
    def add_still(im, dur, sound=None):
        nonlocal t
        fn = os.path.join(tmp, f'{len(segs):04d}.png'); im.save(fn); segs.append((fn, dur))
        a = np.zeros(int(round(dur * SR)), dtype='float32')
        if sound is not None: a[:min(len(a), len(sound))] += sound[:len(a)]
        audio.append(a); t += len(a) / SR
    add_still(S.title(), 3.0)
    for si, sc in enumerate(D['scenes']):
        spec = sc['spec']; stage = 0; gags = list(spec.get('gags', []))
        jk = [b for b in sc['beats'] if 'text' in b]
        for b in sc['beats']:
            if 'countdown' in b:
                for c in range(b['countdown'], 0, -1):
                    sp = dict(spec, _count=c); add_still(S.scene(sp, 1), 1.0, tick())
                stage = 2; continue
            fns = [os.path.join(adir, f'b{bi_glob:03d}.{e}') for e in ('wav', 'mp3')]
            fn = next((x for x in fns if os.path.exists(x)), None)
            if not fn: sys.exit('missing audio ' + fns[0])
            a = read_audio(fn); bi_glob += 1
            joke = None
            if gags and b is jk[-1] and spec.get('kind') != 'question': joke = gags[0]
            im = S.scene(spec, stage, joke)
            dur = len(a) / SR + 0.45
            caps.append((t + 0.05, t + len(a) / SR, b['text']))
            add_still(im, dur, a)
            stage += 1
        if segs: segs[-1] = (segs[-1][0], segs[-1][1] + 0.3); audio.append(np.zeros(int(0.3 * SR), dtype='float32')); t += 0.3
    add_still(S.end(), 4.0)
    A = np.concatenate(audio); peak = np.abs(A).max() or 1; A = (A / peak * 0.89).astype('float32')
    A.tofile(tmp + '/a.f32')
    with open(tmp + '/list.txt', 'w') as f:
        for fn, dur in segs: f.write(f"file '{fn}'\nduration {dur:.4f}\n")
        f.write(f"file '{segs[-1][0]}'\n")
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    name = 'AP-CSP-' + L['num'] + '-' + re.sub(r'[^A-Za-z0-9]+', '-', L['title']).strip('-')
    out = os.path.join(HERE, 'out', name + '.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', tmp + '/list.txt', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp + '/a.f32',
                    '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-tune', 'stillimage', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
                    '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], check=True)
    def ts(x): return f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(x % 1 * 1000):03d}'
    with open(out[:-4] + '.srt', 'w') as f:
        n = 0
        for s0, e0, txt in caps:
            parts = re.split(r'(?<=[.?!:])\s+', txt); tot = sum(len(p) for p in parts) or 1; s = s0
            for p in parts:
                d_ = (e0 - s0) * len(p) / tot; n += 1; f.write(f'{n}\n{ts(s)} --> {ts(s + d_)}\n{p}\n\n'); s += d_
    print(out, f'{t:.1f}s')

if __name__ == '__main__':
    lesson, cmd = sys.argv[1], sys.argv[2]
    if cmd == 'lines': cmd_lines(lesson)
    elif cmd == 'voice-free': cmd_voice_free(lesson)
    elif cmd == 'render': cmd_render(lesson, sys.argv[4] if len(sys.argv) > 4 and sys.argv[3] == '--audio' else None)
