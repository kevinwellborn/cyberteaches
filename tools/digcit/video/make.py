#!/usr/bin/env python3
"""Digital Citizenship lesson videos: two original cartoon characters talk through a lesson (a curious kid + a helper),
with a board that fills in step by step and captions on screen. Free tools only: Kokoro (open-source voice, Apache 2.0),
Pillow drawing, ffmpeg. All characters, names and messages are made up and original to CyberTeaches.

  python3 tools/digcit/video/make.py 1.1 --cast A --out /tmp/out   (cast A = Jay + Bit the robot, cast B = Leo + Nova)
Needs: pip install kokoro-onnx soundfile pillow numpy fonttools brotli; Kokoro model files in $KOKORO_DIR
(kokoro-v1.0.onnx + voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases).
Writes <out>/lesson-<id>-<cast>.mp4 and .srt (captions file for YouTube).
"""
import shutil, hashlib, json, math, os, re, subprocess, sys, argparse, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
W, H, FPS, SR = 1920, 1080, 30, 24000
FONT_DIR = os.environ.get('FONT_DIR', '/tmp/vid/fonts')

UNIT_COLORS = {1: '#3B5BDB', 2: '#0E7C86', 3: '#C2417A', 4: '#D97E16', 5: '#2E9363'}
UNIT_TITLES = {1: 'My Digital Life', 2: 'Privacy and Safety', 3: 'Kindness and Community', 4: 'News and Media Literacy', 5: 'Create and Share Responsibly'}
# Other courses use the same tool: a script with "course": "aifound" (file scripts/aif-<id>.json) picks these labels and colors.
COURSES = {
  'digcit': dict(name='Digital Citizenship', colors=dict(UNIT_COLORS), titles=dict(UNIT_TITLES), poster=['Be', 'safe,', 'kind &', 'smart!']),
  'aifound': dict(name='AI Foundations', colors={1: '#C2417A', 2: '#3B5BDB', 3: '#7A4FD0', 4: '#0E7C86', 5: '#D97E16'},
                  titles={1: 'What AI Is', 2: 'How Machines Learn', 3: 'Generative AI', 4: 'Using AI Responsibly', 5: 'AI and Your Future'}, poster=['Think,', 'check &', 'create', 'smart!']),
}
def use_course(key):
    global COURSE_NAME; c = COURSES[key or 'digcit']; COURSE_NAME = c['name']
    UNIT_COLORS.clear(); UNIT_COLORS.update(c['colors']); UNIT_TITLES.clear(); UNIT_TITLES.update(c['titles']); return c
COURSE_NAME = 'Digital Citizenship'
FAST = False   # faster pace (shorter gaps): scripts with "pace": "fast" (AI Foundations 1.2+, Kevin 2026-12-21)
INK, NAVY, GOLD = '#14212B', '#111A33', '#E9B21B'

CASTS = {
  'A': {'kid': dict(name='Jay', voice='af_heart', speed=1.0, kind='human', skin='#A86B45', hair='#2B1B14', style='puffs', shirt='#F2B33D', pants='#2F3E73', color='#E9A11B'),
        'helper': dict(name='Bit', voice='am_michael', speed=1.0, kind='robot', body='#4F7FE8', color='#5B8DEF'),
        'wall': ('#EAF1FB', '#D7E4F7'), 'floor': '#C9D6EA'},
  # Kevin's pick (2026-12-17): cast A look with ElevenLabs voices, a kid voice for Jay and a robot voice for Bit.
  'E': {'kid': dict(name='Jay', voice='af_heart', pitch=1.12, eleven=os.environ.get('ELEVEN_KID', ''), kind='human', skin='#A86B45', hair='#2B1B14', style='puffs', shirt='#F2B33D', pants='#2F3E73', color='#E9A11B'),
        'helper': dict(name='Bit', voice='am_michael', eleven=os.environ.get('ELEVEN_BIT', ''), robot=True, kind='robot', look='logo', body='#22406A', color='#3CC59A'),
        'wall': ('#EAF1FB', '#D7E4F7'), 'floor': '#C9D6EA'},
  'B': {'kid': dict(name='Leo', voice='am_puck', speed=1.02, kind='human', skin='#F1C6A0', hair='#6B3E1E', style='short', shirt='#2E9363', pants='#3A3A4A', color='#2E9363'),
        'helper': dict(name='Nova', voice='bf_emma', speed=1.0, kind='human', skin='#6B4226', hair='#1A1110', style='long', shirt='#7B4FD6', pants='#1F2A44', color='#8B5CF6', tall=True),
        'wall': ('#FBF3E6', '#F3E2C6'), 'floor': '#E2CBA4'},
}

def font(kind, size):
    f = {'display': 'bricolage-grotesque-latin-744f1255.ttf', 'bold': 'atkinson-hyperlegible-latin-16709f93.ttf',
         'body': 'atkinson-hyperlegible-latin-d4c6b24c.ttf'}[kind]
    return ImageFont.truetype(os.path.join(FONT_DIR, f), size)

def rgb(h, a=255):
    h = h.lstrip('#'); return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)

def mix(h, t, other='#FFFFFF'):
    a, b = rgb(h), rgb(other); return tuple(round(a[i] * (1 - t) + b[i] * t) for i in range(3)) + (255,)

def wrap(draw, text, fnt, width):
    out, line = [], ''
    for w in text.split():
        t = (line + ' ' + w).strip()
        if draw.textlength(t, font=fnt) <= width: line = t
        else: out.append(line); line = w
    if line: out.append(line)
    return out

# ---------------------------------------------------------------- characters (drawn at 2x, then scaled down)
CW, CH = 360, 620
def thick(d, a, b, w, fill):
    d.line([a, b], fill=fill, width=w); r = w // 2
    for p in (a, b): d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=fill)

def draw_human(c, mouth, blink, gesture, side, expr='normal'):
    S = 2; im = Image.new('RGBA', (CW * S, CH * S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    tall = c.get('tall'); dy = -60 if tall else 0      # taller helper: head higher
    skin, hair, shirt = rgb(c['skin']), rgb(c['hair']), rgb(c['shirt'])
    dark = mix(c['shirt'], 0.25, '#000000')
    cx = 360; toward = 1 if side == 'left' else -1      # which way the board is
    # legs + shoes
    for x in (cx - 70, cx + 70):
        d.rounded_rectangle([x - 48, 900 + dy, x + 48, 1170], 30, fill=rgb(c['pants']))
        d.rounded_rectangle([x - 62, 1140, x + 62, 1200], 28, fill=rgb('#22252B'))
    if c['style'] == 'long':      # long hair behind the body
        d.rounded_rectangle([cx - 200, 250 + dy, cx + 200, 760 + dy], 120, fill=hair)
    # arms (behind body when idle)
    sh_l, sh_r = (cx - 150, 620 + dy), (cx + 150, 620 + dy)
    arm_w = 74
    def arm(sh, out, raised):
        if raised: hand = (sh[0] + out * 150, sh[1] - 190)
        else: hand = (sh[0] + out * 40, sh[1] + 300)
        thick(d, sh, hand, arm_w, shirt); d.ellipse([hand[0] - 42, hand[1] - 42, hand[0] + 42, hand[1] + 42], fill=skin)
    arm(sh_l, -1, gesture and toward == -1); arm(sh_r, 1, gesture and toward == 1)
    # body (shirt/hoodie)
    d.rounded_rectangle([cx - 180, 560 + dy, cx + 180, 950 + dy], 90, fill=shirt)
    if c['kind'] == 'human' and not tall:      # hoodie pocket + strings
        d.rounded_rectangle([cx - 110, 800 + dy, cx + 110, 900 + dy], 30, fill=dark)
        for x in (cx - 40, cx + 40): thick(d, (x, 600 + dy), (x, 700 + dy), 12, rgb('#FFFFFF'))
    else:                                       # jacket with a light shirt and a badge
        d.polygon([(cx - 70, 570 + dy), (cx + 70, 570 + dy), (cx, 760 + dy)], fill=rgb('#F5F2FF'))
        d.rounded_rectangle([cx + 70, 660 + dy, cx + 140, 700 + dy], 10, fill=rgb(GOLD))
    # neck + head
    d.rounded_rectangle([cx - 50, 500 + dy, cx + 50, 600 + dy], 30, fill=skin)
    hx, hy, r = cx, 360 + dy, 190
    if c['style'] == 'puffs':
        for px in (cx - 185, cx + 185): d.ellipse([px - 95, hy - 230, px + 95, hy - 40], fill=hair)
    d.ellipse([hx - r - 10, hy - r - 20, hx + r + 10, hy + r - 30], fill=hair)
    d.ellipse([hx - 205, hy - 10, hx - 155, hy + 70], fill=skin); d.ellipse([hx + 155, hy - 10, hx + 205, hy + 70], fill=skin)  # ears
    d.ellipse([hx - r, hy - r, hx + r, hy + r], fill=skin)
    # hair on top of the head
    if c['style'] == 'short':
        d.chord([hx - r - 8, hy - r - 25, hx + r + 8, hy + r - 60], 180, 360, fill=hair)
        d.polygon([(hx - 120, hy - 120), (hx - 40, hy - 60), (hx + 60, hy - 130), (hx + 150, hy - 70), (hx + 190, hy - 130), (hx - 190, hy - 130)], fill=hair)
    else:
        d.chord([hx - r - 10, hy - r - 20, hx + r + 10, hy + r - 90], 180, 360, fill=hair)
        for k in range(4): d.ellipse([hx - 105 + k * 70 - 50, hy - 150, hx - 105 + k * 70 + 50, hy - 70], fill=hair)
    # face (looks toward the other character / board)
    ex = 22 * toward
    big = 10 if expr == 'wow' else 0
    brow = {'question': -26, 'wow': -32, 'happy': -8}.get(expr, 0)
    for n, x in enumerate((hx - 72, hx + 72)):
        if blink: thick(d, (x - 32, hy + 30), (x + 32, hy + 30), 12, rgb(INK))
        elif expr == 'happy' and mouth == 0: d.arc([x - 34, hy + 8, x + 34, hy + 64], 200, 340, fill=rgb(INK), width=14)
        else:
            d.ellipse([x - 32 - big, hy - 10 - big, x + 32 + big, hy + 66 + big], fill=rgb('#FFFFFF'))
            d.ellipse([x - 20 + ex, hy + 8, x + 20 + ex, hy + 52], fill=rgb(INK))
            d.ellipse([x - 8 + ex, hy + 14, x + 4 + ex, hy + 26], fill=rgb('#FFFFFF'))
        b = brow - (14 if expr == 'question' and n == (0 if toward == 1 else 1) else 0)   # one brow higher when asking
        d.arc([x - 40, hy - 50 + b, x + 40, hy + 10 + b], 200, 340, fill=hair, width=14)
    d.arc([hx - 20, hy + 70, hx + 20, hy + 100], 20, 160, fill=mix(c['skin'], 0.35, '#000000'), width=8)
    cheek = Image.new('RGBA', im.size, (0, 0, 0, 0)); cd = ImageDraw.Draw(cheek)
    for x in (hx - 120, hx + 120): cd.ellipse([x - 34, hy + 80, x + 34, hy + 118], fill=(255, 110, 120, 70))
    im.alpha_composite(cheek); d = ImageDraw.Draw(im)
    my = hy + 135
    if mouth == 0 and expr == 'happy':
        d.chord([hx - 62, my - 40, hx + 62, my + 46], 0, 180, fill=rgb('#5A1E1E')); d.chord([hx - 40, my + 8, hx + 40, my + 46], 0, 180, fill=rgb('#E77A86'))
    elif mouth == 0 and expr == 'wow': d.ellipse([hx - 22, my - 8, hx + 22, my + 40], fill=rgb('#5A1E1E'))
    elif mouth == 0: d.arc([hx - 52, my - 50, hx + 52, my + 20], 25, 155, fill=rgb('#5A1E1E'), width=12)
    else:
        w, h = [0, 40, 52, 60][mouth], [0, 22, 40, 58][mouth]
        d.rounded_rectangle([hx - w, my - h // 2, hx + w, my + h // 2 + 10], min(w, h // 2 + 5), fill=rgb('#5A1E1E'))
        if mouth >= 2: d.ellipse([hx - w * .55, my + h * .1, hx + w * .55, my + h // 2 + 8], fill=rgb('#E77A86'))
    return im.resize((CW, CH), Image.LANCZOS)

def draw_robot(c, mouth, blink, gesture, side):
    S = 2; im = Image.new('RGBA', (CW * S, CH * S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    body, edge, glow = rgb(c['body']), rgb('#2C4FA8'), rgb('#5EF0E8')
    metal = rgb('#9AA9C2'); cx = 360; toward = 1 if side == 'left' else -1
    # jet base
    d.rounded_rectangle([cx - 90, 960, cx + 90, 1040], 30, fill=rgb('#2C3E70'))
    d.polygon([(cx - 60, 1040), (cx + 60, 1040), (cx, 1120)], fill=(255, 190, 60, 200))
    # arms
    def arm(sh, out, raised):
        hand = (sh[0] + out * 170, sh[1] - 170) if raised else (sh[0] + out * 50, sh[1] + 250)
        thick(d, sh, hand, 44, metal); d.ellipse([hand[0] - 40, hand[1] - 40, hand[0] + 40, hand[1] + 40], fill=body, outline=edge, width=8)
    sh_l, sh_r = (cx - 160, 640), (cx + 160, 640)
    arm(sh_l, -1, gesture and toward == -1); arm(sh_r, 1, gesture and toward == 1)
    # body
    d.rounded_rectangle([cx - 170, 580, cx + 170, 980], 80, fill=body, outline=edge, width=10)
    d.rounded_rectangle([cx - 95, 660, cx + 95, 860], 40, fill=mix(c['body'], 0.55))
    d.polygon([(cx, 690), (cx + 55, 715), (cx + 45, 790), (cx, 830), (cx - 45, 790), (cx - 55, 715)], fill=rgb(GOLD))
    d.rectangle([cx - 40, 520, cx + 40, 600], fill=metal)
    # antenna + head
    thick(d, (cx, 170), (cx, 70), 16, metal); d.ellipse([cx - 30, 30, cx + 30, 90], fill=rgb('#FF6B6B'))
    for x in (cx - 225, cx + 225): d.ellipse([x - 38, 300, x + 38, 376], fill=metal, outline=edge, width=8)
    d.rounded_rectangle([cx - 215, 160, cx + 215, 530], 90, fill=body, outline=edge, width=10)
    d.rounded_rectangle([cx - 170, 205, cx + 170, 485], 60, fill=rgb('#14212B'))
    ex = 18 * toward
    for x in (cx - 72, cx + 72):
        if blink: thick(d, (x - 34 + ex, 310), (x + 34 + ex, 310), 14, glow)
        else: d.rounded_rectangle([x - 30 + ex, 262, x + 30 + ex, 352], 30, fill=glow)
    my = 415
    if mouth == 0: d.arc([cx - 60, my - 60, cx + 60, my + 14], 25, 155, fill=glow, width=12)
    else:
        h = [0, 14, 30, 46][mouth]
        d.rounded_rectangle([cx - 56, my - h // 2, cx + 56, my + h // 2 + 6], 12, fill=glow)
    return im.resize((CW, CH), Image.LANCZOS)

def draw_logo_robot(c, mouth, blink, gesture, side, expr='normal'):
    """Bit in the CyberTeaches logo look: graduation cap, shield body (navy half with circuit lines, green-to-blue half
    with an open book)."""
    S = 2; w, h = CW * S, CH * S
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    navy, navy2, teal, cyan, blue, glow = rgb('#22406A'), rgb('#18304F'), rgb('#3CC59A'), rgb('#14CFE0'), rgb('#1A9AD6'), rgb('#3EF0D0')
    cx = 360; toward = 1 if side == 'left' else -1
    # arms (behind the body)
    def arm(sh, out, raised):
        hand = (sh[0] + out * 170, sh[1] - 170) if raised else (sh[0] + out * 45, sh[1] + 250)
        thick(d, sh, hand, 46, navy); d.ellipse([hand[0] - 40, hand[1] - 40, hand[0] + 40, hand[1] + 40], fill=teal, outline=navy2, width=8)
    arm((cx - 165, 640), -1, gesture and toward == -1); arm((cx + 165, 640), 1, gesture and toward == 1)
    # glow under the shield point (it floats)
    g = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([cx - 70, 1010, cx + 70, 1090], fill=(62, 240, 208, 150))
    im.alpha_composite(g.filter(ImageFilter.GaussianBlur(14))); d = ImageDraw.Draw(im)
    # shield body: left half navy, right half green -> blue, white gap in the middle like the logo
    def qb(p0, p1, p2, n=24): return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]) for t in [k / n for k in range(n + 1)]]
    top = qb((cx - 200, 575), (cx - 90, 560), (cx - 8, 520)) + qb((cx + 8, 520), (cx + 90, 560), (cx + 200, 575))
    right = qb((cx + 205, 600), (cx + 210, 880), (cx, 1040)); left = qb((cx, 1040), (cx - 210, 880), (cx - 205, 600))
    mask = Image.new('L', (w, h), 0); ImageDraw.Draw(mask).polygon(top + right + left, fill=255)
    grad = Image.new('RGBA', (w, h)); gd = ImageDraw.Draw(grad)
    for y in range(500, 1060):
        t = (y - 520) / 520; t = max(0, min(1, t)); gd.line([(cx, y), (w, y)], fill=tuple(round(teal[i] * (1 - t) + blue[i] * t) for i in range(3)) + (255,))
    gd.rectangle([0, 0, cx - 6, h], fill=navy); gd.rectangle([cx - 6, 0, cx + 6, h], fill=(0, 0, 0, 0))
    body = Image.new('RGBA', (w, h), (0, 0, 0, 0)); body.paste(grad, (0, 0), mask); im.alpha_composite(body); d = ImageDraw.Draw(im)
    # circuit lines on the navy half
    for (x0, y0, x1, y1, x2, y2, col) in [(cx - 150, 640, cx - 150, 700, cx - 70, 760, cyan), (cx - 95, 600, cx - 95, 690, cx - 95, 900, teal), (cx - 40, 660, cx - 40, 740, cx - 40, 960, blue)]:
        d.line([(x0, y0), (x1, y1), (x2, y2)], fill=col, width=12, joint='curve')
        d.ellipse([x0 - 22, y0 - 22, x0 + 22, y0 + 22], outline=col, width=10)
    # open book on the green half
    bx, by = cx + 110, 720
    for sgn in (-1, 1):
        d.polygon([(bx, by + 20), (bx + sgn * 80, by - 10), (bx + sgn * 80, by + 110), (bx, by + 140)], fill=rgb('#7FF2E0'), outline=rgb('#FFFFFF'))
        d.line([(bx, by + 20), (bx + sgn * 80, by - 10), (bx + sgn * 80, by + 110), (bx, by + 140)], fill=rgb('#FFFFFF'), width=8, joint='curve')
    d.line([(bx, by + 20), (bx, by + 140)], fill=rgb('#FFFFFF'), width=8)
    # neck + head
    d.rounded_rectangle([cx - 45, 470, cx + 45, 540], 12, fill=navy2)
    for x in (cx - 222, cx + 222): d.ellipse([x - 34, 290, x + 34, 358], fill=teal, outline=navy2, width=8)
    d.rounded_rectangle([cx - 210, 175, cx + 210, 490], 90, fill=navy, outline=navy2, width=10)
    d.rounded_rectangle([cx - 165, 215, cx + 165, 450], 60, fill=rgb('#0C1A2E'))
    ex = 18 * toward
    for n, x in enumerate((cx - 70, cx + 70)):
        if blink: thick(d, (x - 32 + ex, 310), (x + 32 + ex, 310), 14, glow)
        elif expr == 'happy': d.arc([x - 34 + ex, 280, x + 34 + ex, 350], 200, 340, fill=glow, width=16)
        elif expr == 'wow': d.ellipse([x - 38 + ex, 262, x + 38 + ex, 352], fill=glow)
        elif expr == 'question' and n == 1: d.rounded_rectangle([x - 28 + ex, 290, x + 28 + ex, 345], 26, fill=glow)
        else: d.rounded_rectangle([x - 28 + ex, 265, x + 28 + ex, 350], 28, fill=glow)
    my = 400
    if mouth == 0 and expr == 'happy': d.chord([cx - 60, my - 40, cx + 60, my + 34], 0, 180, fill=glow)
    elif mouth == 0: d.arc([cx - 58, my - 56, cx + 58, my + 14], 25, 155, fill=glow, width=12)
    else:
        hh = [0, 14, 28, 42][mouth]; d.rounded_rectangle([cx - 54, my - hh // 2, cx + 54, my + hh // 2 + 6], 12, fill=glow)
    # graduation cap with a green tassel
    d.chord([cx - 175, 110, cx + 175, 250], 180, 360, fill=navy2)
    d.rectangle([cx - 175, 150, cx + 175, 185], fill=navy2)
    d.polygon([(cx, 40), (cx + 290, 125), (cx, 205), (cx - 290, 125)], fill=navy)
    tx = cx + 250; d.line([(cx, 125), (tx, 140)], fill=teal, width=8); d.line([(tx, 140), (tx, 240)], fill=teal, width=10)
    d.ellipse([tx - 16, 228, tx + 16, 260], fill=teal); d.polygon([(tx - 18, 255), (tx + 18, 255), (tx + 26, 320), (tx - 26, 320)], fill=teal)
    return im.resize((CW, CH), Image.LANCZOS)

class Actor:
    def __init__(self, c, side):
        self.c, self.side, self.cache = c, side, {}
    def sprite(self, mouth, blink, gesture, expr='normal', tilt=0.0):
        k = (mouth, blink, gesture, expr)
        if k not in self.cache:
            f = draw_logo_robot if self.c.get('look') == 'logo' else draw_robot if self.c['kind'] == 'robot' else draw_human
            self.cache[k] = f(self.c, mouth, blink, gesture, self.side, *(() if f is draw_robot else (expr,)))
        im = self.cache[k]; tilt = round(tilt * 2) / 2
        if tilt:
            kt = k + (tilt,)
            if kt not in self.cache: self.cache[kt] = im.rotate(tilt, resample=Image.BICUBIC, center=(CW / 2, CH * 0.85))
            im = self.cache[kt]
        return im

# ---------------------------------------------------------------- board (the lesson screen between the characters)
BW, BH = 1100, 690
def icon(d, name, x, y, r, col):
    """Simple original line icons, centered at x,y."""
    W_ = max(6, r // 6); white = rgb('#FFFFFF')
    d.ellipse([x - r, y - r, x + r, y + r], fill=rgb(col))
    s = r * 0.55
    if name == 'check': d.line([(x - s * .8, y), (x - s * .2, y + s * .6), (x + s * .9, y - s * .6)], fill=white, width=W_, joint='curve')
    elif name == 'heart':
        d.ellipse([x - s, y - s * .75, x, y + s * .25], fill=white); d.ellipse([x, y - s * .75, x + s, y + s * .25], fill=white)
        d.polygon([(x - s * .97, y - s * .1), (x + s * .97, y - s * .1), (x, y + s * .95)], fill=white)
    elif name == 'star':
        pts = [(x + math.cos(math.pi / 2 + k * math.pi / 5) * (s if k % 2 == 0 else s * .45), y - math.sin(math.pi / 2 + k * math.pi / 5) * (s if k % 2 == 0 else s * .45)) for k in range(10)]
        d.polygon(pts, fill=white)
    elif name == 'lock':
        d.arc([x - s * .55, y - s * 1.05, x + s * .55, y + s * .1], 180, 360, fill=white, width=W_)
        d.line([(x - s * .55, y - s * .5), (x - s * .55, y - s * .1)], fill=white, width=W_); d.line([(x + s * .55, y - s * .5), (x + s * .55, y - s * .1)], fill=white, width=W_)
        d.rounded_rectangle([x - s * .85, y - s * .2, x + s * .85, y + s * .85], r // 8, fill=white)
        d.ellipse([x - s * .15, y + s * .15, x + s * .15, y + s * .45], fill=rgb(col))
    elif name == 'shield': d.polygon([(x, y - s), (x + s * .85, y - s * .6), (x + s * .7, y + s * .4), (x, y + s), (x - s * .7, y + s * .4), (x - s * .85, y - s * .6)], fill=white)
    elif name == 'book':
        d.polygon([(x - s, y - s * .6), (x - s * .05, y - s * .4), (x - s * .05, y + s * .8), (x - s, y + s * .6)], fill=white)
        d.polygon([(x + s, y - s * .6), (x + s * .05, y - s * .4), (x + s * .05, y + s * .8), (x + s, y + s * .6)], fill=white)
    elif name == 'speech':
        d.rounded_rectangle([x - s, y - s * .75, x + s, y + s * .45], r // 5, fill=white); d.polygon([(x - s * .4, y + s * .4), (x - s * .6, y + s * .95), (x, y + s * .4)], fill=white)
    elif name == 'rules':
        d.rounded_rectangle([x - s * .75, y - s * .9, x + s * .75, y + s * .95], r // 10, fill=white)
        for k in range(3): d.line([(x - s * .45, y - s * .35 + k * s * .45), (x + s * .45, y - s * .35 + k * s * .45)], fill=rgb(col), width=max(4, W_ // 2))
    elif name == 'town':
        for ox, sc in ((-s * .45, .8), (s * .45, 1)):
            hx = x + ox; b = s * .5 * sc
            d.polygon([(hx - b * 1.2, y), (hx, y - b * 1.4), (hx + b * 1.2, y)], fill=white); d.rectangle([hx - b * .85, y, hx + b * .85, y + b * 1.4], fill=white)
    elif name == 'scale':
        d.line([(x, y - s), (x, y + s * .8)], fill=white, width=W_); d.line([(x - s, y - s * .55), (x + s, y - s * .55)], fill=white, width=W_)
        for px in (x - s * .8, x + s * .8): d.chord([px - s * .4, y - s * .4, px + s * .4, y + s * .4], 0, 180, fill=white)
        d.line([(x - s * .5, y + s * .8), (x + s * .5, y + s * .8)], fill=white, width=W_)
    elif name == 'globe':
        d.ellipse([x - s, y - s, x + s, y + s], outline=white, width=W_); d.ellipse([x - s * .45, y - s, x + s * .45, y + s], outline=white, width=max(4, W_ * 2 // 3))
        d.line([(x - s, y), (x + s, y)], fill=white, width=max(4, W_ * 2 // 3))
    elif name == 'clock':
        d.ellipse([x - s, y - s, x + s, y + s], outline=white, width=W_); d.line([(x, y), (x, y - s * .6)], fill=white, width=W_); d.line([(x, y), (x + s * .45, y)], fill=white, width=W_)
    elif name == 'bell':
        d.pieslice([x - s * .75, y - s * .9, x + s * .75, y + s * .6], 180, 360, fill=white); d.rectangle([x - s * .75, y - s * .15, x + s * .75, y + s * .45], fill=white)
        d.rectangle([x - s * .95, y + s * .4, x + s * .95, y + s * .6], fill=white); d.ellipse([x - s * .22, y + s * .55, x + s * .22, y + s * .95], fill=white)
    elif name == 'moon':
        d.ellipse([x - s * .85, y - s * .85, x + s * .85, y + s * .85], fill=white); d.ellipse([x - s * .35, y - s * 1.05, x + s * 1.1, y + s * .45], fill=rgb(col))
    elif name == 'eye':
        d.ellipse([x - s, y - s * .55, x + s, y + s * .55], fill=white); d.ellipse([x - s * .35, y - s * .35, x + s * .35, y + s * .35], fill=rgb(col))
    elif name == 'user':
        d.ellipse([x - s * .4, y - s * .9, x + s * .4, y - s * .1], fill=white); d.chord([x - s * .85, y, x + s * .85, y + s * 1.5], 180, 360, fill=white)
    elif name == 'trash':
        d.rectangle([x - s * .8, y - s * .7, x + s * .8, y - s * .5], fill=white); d.polygon([(x - s * .6, y - s * .4), (x + s * .6, y - s * .4), (x + s * .45, y + s * .9), (x - s * .45, y + s * .9)], fill=white)
    elif name == 'camera':
        d.rounded_rectangle([x - s, y - s * .55, x + s, y + s * .75], r // 8, fill=white); d.ellipse([x - s * .4, y - s * .3, x + s * .4, y + s * .5], fill=rgb(col))
        d.rectangle([x - s * .4, y - s * .8, x + s * .1, y - s * .5], fill=white)
    elif name == 'bulb':
        d.ellipse([x - s * .7, y - s, x + s * .7, y + s * .4], fill=white); d.rectangle([x - s * .35, y + s * .3, x + s * .35, y + s * .85], fill=white)
        d.line([(x - s * .35, y + s * .55), (x + s * .35, y + s * .55)], fill=rgb(col), width=max(4, W_ // 2))
    elif name == 'chart':
        for k, hh in enumerate((.5, 1.0, 1.6)): d.rectangle([x - s * .9 + k * s * .65, y + s * .8 - hh * s, x - s * .45 + k * s * .65, y + s * .8], fill=white)
        d.line([(x - s, y - s * .1), (x - s * .2, y - s * .5), (x + s * .3, y - s * .3), (x + s, y - s * .95)], fill=white, width=max(4, W_ * 2 // 3))
    elif name == 'spark':
        for rr, k in ((1.0, 0), (.5, 1)):
            q = s * rr; cx2, cy2 = (x - s * .15, y + s * .1) if k == 0 else (x + s * .6, y - s * .6)
            d.polygon([(cx2, cy2 - q), (cx2 + q * .25, cy2 - q * .25), (cx2 + q, cy2), (cx2 + q * .25, cy2 + q * .25), (cx2, cy2 + q), (cx2 - q * .25, cy2 + q * .25), (cx2 - q, cy2), (cx2 - q * .25, cy2 - q * .25)], fill=white)
    elif name == 'play': d.polygon([(x - s * .5, y - s * .75), (x + s * .85, y), (x - s * .5, y + s * .75)], fill=white)
    else: d.text((x, y), name[:1].upper(), font=font('display', r), fill=white, anchor='mm')


PIC_DIR = os.path.join(HERE, 'pics')
_pic_cache = {}
def pic(name, size):
    if (name, size) not in _pic_cache:
        im = Image.open(os.path.join(PIC_DIR, name + '.png')).convert('RGBA'); k = size / max(im.size); im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS); _pic_cache[(name, size)] = im
    return _pic_cache[(name, size)]

def pic_card(im, d, box, it, col, on, now):
    """One picture card: big 3D picture (+ small badge picture), short label, optional tag pill."""
    x0, y0, x1, y1 = [int(v) for v in box]; w, h = x1 - x0, y1 - y0
    if not on:
        d.rounded_rectangle(box, 44, fill=rgb('#F3F6F9'), outline=rgb('#DCE3EA'), width=6)
        d.text(((x0 + x1) // 2, (y0 + y1) // 2), '?', font=font('display', int(min(w, h) * .35)), fill=rgb('#C9D3DD'), anchor='mm'); return
    c2 = it.get('color') or col
    d.rounded_rectangle(box, 44, fill=mix(c2, 0.86) if now else mix(c2, 0.93), outline=rgb(c2) if now else mix(c2, .6), width=12 if now else 6)
    lab_h = int(h * .22) if it.get('label') else 0
    ps = int(min(w * .74, (h - lab_h) * .78)); imgs = it['img'] if isinstance(it['img'], list) else [it['img']]
    main = pic(imgs[0], ps); cx, cy = (x0 + x1) // 2, y0 + (h - lab_h) // 2 + 8
    sh = Image.new('RGBA', main.size, (0, 0, 0, 0)); sh.putalpha(main.getchannel('A').point(lambda a: a * .25))
    im.alpha_composite(Image.merge('RGBA', (*[Image.new('L', main.size, 30)] * 3, sh.getchannel('A'))).filter(ImageFilter.GaussianBlur(10)), (cx - main.width // 2 + 10, cy - main.height // 2 + 18))
    im.alpha_composite(main, (cx - main.width // 2, cy - main.height // 2))
    if len(imgs) > 1:
        b = pic(imgs[1], int(ps * .5)); bx, by = cx + main.width // 2 - b.width // 2 + 10, cy + main.height // 2 - b.height + 10
        d.ellipse([bx - 14, by - 14, bx + b.width + 14, by + b.height + 14], fill=rgb('#FFFFFF'), outline=rgb(c2), width=6)
        im.alpha_composite(b, (bx, by))
    if it.get('label'):
        f = font('display', int(min(80, lab_h * .62))); ls = wrap(d, it['label'], f, w - 50)
        while len(ls) > 2 or max(d.textlength(l, font=f) for l in ls) > w - 40: f = font('display', f.size - 4); ls = wrap(d, it['label'], f, w - 50)
        for k, ln in enumerate(ls): d.text((cx, y1 - lab_h // 2 - 10 + (k - (len(ls) - 1) / 2) * f.size * 1.05), ln, font=f, fill=rgb(INK), anchor='mm')
    if it.get('tag'):
        t, tc = it['tag']; tf = font('bold', 44); tw = d.textlength(t, font=tf) + 60
        d.rounded_rectangle([x0 + 26, y0 + 26, x0 + 26 + tw, y0 + 100], 37, fill=rgb(tc)); d.text((x0 + 26 + tw / 2, y0 + 63), t, font=tf, fill=rgb('#FFFFFF'), anchor='mm')

def pic_row(im, d, box, it, col, on, now):
    """Picture on the left, short label on the right (used inside the two-panel board)."""
    x0, y0, x1, y1 = [int(v) for v in box]; h = y1 - y0
    if not on:
        d.rounded_rectangle(box, 36, fill=rgb('#FFFFFF', 140), outline=rgb('#DCE3EA'), width=5); return
    d.rounded_rectangle(box, 36, fill=rgb('#FFFFFF'), outline=rgb(col) if now else mix(col, .6), width=10 if now else 5)
    imgs = it['img'] if isinstance(it['img'], list) else [it['img']]; ps = int(h * .82); m = pic(imgs[0], ps)
    im.alpha_composite(m, (x0 + 30, y0 + (h - m.height) // 2))
    if len(imgs) > 1: b = pic(imgs[1], int(ps * .45)); im.alpha_composite(b, (x0 + 30 + m.width - b.width // 2, y0 + h - b.height - 6))
    tx = x0 + 60 + ps + 30; f = font('display', 70); ls = wrap(d, it['label'], f, x1 - tx - 30)
    while len(ls) > 2: f = font('display', f.size - 4); ls = wrap(d, it['label'], f, x1 - tx - 30)
    for k, ln in enumerate(ls): d.text((tx, y0 + h // 2 + (k - (len(ls) - 1) / 2) * f.size * 1.08), ln, font=f, fill=rgb(INK), anchor='lm')

def pics_board(im, d, b, stage, col, w, h, top):
    items = b['items']
    if b.get('cols'):          # two panels side by side; item 'col' = 0 or 1
        pw = (w - 120 - 40) // 2
        for k, (title, c2) in enumerate(b['cols']):
            px = 60 + k * (pw + 40)
            d.rounded_rectangle([px, top, px + pw, h - 40], 44, fill=mix(c2, 0.92))
            d.rounded_rectangle([px, top, px + pw, top + 110], 44, fill=rgb(c2)); d.rectangle([px, top + 70, px + pw, top + 110], fill=rgb(c2))
            d.text((px + pw // 2, top + 56), title, font=font('display', 64), fill=rgb('#FFFFFF'), anchor='mm')
            mine = [(i, it) for i, it in enumerate(items) if it.get('col', 0) == k]; n = len(mine); rh = (h - 60 - top - 130 - 20 * (n - 1)) / max(1, n)
            for j, (i, it) in enumerate(mine):
                y = top + 130 + j * (rh + 20); pic_row(im, d, [px + 20, y, px + pw - 20, y + rh], it, c2, i < stage, i == stage - 1)
        return
    n = len(items); rows = 1 if n <= 3 else 2; per = math.ceil(n / rows); gap = 34
    rh = (h - top - 40 - gap * (rows - 1)) / rows
    for i, it in enumerate(items):
        r_, c_ = divmod(i, per); inrow = min(per, n - r_ * per); cw = (w - 120 - gap * (per - 1)) / per
        x = (w - (inrow * cw + (inrow - 1) * gap)) / 2 + c_ * (cw + gap); y = top + r_ * (rh + gap)
        pic_card(im, d, [x, y, x + cw, y + rh], it, col, i < stage, i == stage - 1)

def board_img(b, stage, meta, cast):
    S = 2; w, h = BW * S, BH * S
    col = b.get('color') or UNIT_COLORS[meta['unit']]
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], 60, fill=rgb('#FFFFFF'), outline=rgb('#D3DCE3'), width=6)
    t = b['type']
    def header(text):
        d.rounded_rectangle([0, 0, w - 1, 170], 60, fill=rgb(col)); d.rectangle([0, 100, w - 1, 170], fill=rgb(col))
        d.text((70, 88), text, font=font('display', 92), fill=rgb('#FFFFFF'), anchor='lm')
    if t == 'title':
        d.rounded_rectangle([0, 0, w - 1, h - 1], 60, fill=rgb(col))
        d.text((w // 2, 250), f'UNIT {meta["unit"]} · LESSON {meta["id"]}', font=font('bold', 64), fill=rgb('#FFFFFF', 220), anchor='mm')
        lines = wrap(d, meta['title'], font('display', 150), w - 200)
        for i, ln in enumerate(lines): d.text((w // 2, 470 + i * 170 - (len(lines) - 1) * 85), ln, font=font('display', 150), fill=rgb('#FFFFFF'), anchor='mm')
        sub = f'{COURSE_NAME} · {UNIT_TITLES[meta["unit"]]}'; pw = max(520, int(d.textlength(sub, font=font('bold', 56)) / 2) + 70)
        d.rounded_rectangle([w // 2 - pw, 900, w // 2 + pw, 1010], 55, fill=rgb('#FFFFFF', 40))
        d.text((w // 2, 955), sub, font=font('bold', 56), fill=rgb('#FFFFFF'), anchor='mm')
        d.text((w // 2, 1220), 'CyberTeaches', font=font('display', 70), fill=rgb(GOLD), anchor='mm')
    elif t == 'bullets':
        header(b['head']); y = 230; n = len(b['items']); rowh = min(190, (h - 260) // n)
        for i, (ic, text) in enumerate(b['items']):
            if i >= stage: break
            if i == stage - 1: d.rounded_rectangle([40, y - 10, w - 40, y + rowh - 20], 40, fill=mix(col, 0.88))
            icon(d, ic, 130, y + (rowh - 30) // 2, min(62, rowh // 2 - 18), col)
            f = font('bold', 66 if rowh > 150 else 58); ls = wrap(d, text, f, w - 330)
            for k, ln in enumerate(ls): d.text((230, y + (rowh - 30) // 2 + (k - (len(ls) - 1) / 2) * 72), ln, font=f, fill=rgb(INK), anchor='lm')
            y += rowh
    elif t == 'columns':
        header(b['head']); cols = b['cols']; cw = (w - 120 - 40) // 2
        for k, (title, c2) in enumerate(cols):
            x0 = 60 + k * (cw + 40)
            d.rounded_rectangle([x0, 210, x0 + cw, h - 40], 40, fill=mix(c2, 0.9))
            d.rounded_rectangle([x0, 210, x0 + cw, 320], 40, fill=rgb(c2)); d.rectangle([x0, 280, x0 + cw, 320], fill=rgb(c2))
            d.text((x0 + cw // 2, 265), title, font=font('display', 58), fill=rgb('#FFFFFF'), anchor='mm')
        n = [0, 0]; rowh = min(150, (h - 400) // max(1, max(sum(1 for it in b['items'] if it[0] == k) for k in (0, 1))))
        for i, (k, text) in enumerate(b['items']):
            if i >= stage: break
            x0 = 60 + k * (cw + 40); y = 350 + n[k] * rowh; n[k] += 1
            d.rounded_rectangle([x0 + 30, y, x0 + cw - 30, y + rowh - 22], 30, fill=rgb('#FFFFFF'), outline=rgb(cols[k][1]) if i == stage - 1 else rgb('#D3DCE3'), width=8 if i == stage - 1 else 4)
            f = font('bold', 54); ls = wrap(d, text, f, cw - 120)
            for j, ln in enumerate(ls): d.text((x0 + cw // 2, y + (rowh - 22) // 2 + (j - (len(ls) - 1) / 2) * 60), ln, font=f, fill=rgb(INK), anchor='mm')
    elif t == 'chat':
        header(b['head'])
        d.rounded_rectangle([360, 210, w - 360, h - 40], 50, fill=rgb('#F1F4F8'), outline=rgb('#C9D3DD'), width=6)
        d.text((w // 2, 270), b['group'], font=font('bold', 50), fill=rgb('#5A6874'), anchor='mm'); y = 330
        for i, (who, text, c2) in enumerate(b['msgs'][:stage]):
            f = font('body', 54); ls = wrap(d, text, f, w - 1000); bh = 96 + 62 * len(ls)
            d.rounded_rectangle([420, y, 420 + max(d.textlength(l, font=f) for l in ls + [who]) + 80, y + bh], 36, fill=rgb('#FFFFFF'), outline=rgb('#D3DCE3'), width=4)
            d.text((460, y + 18), who, font=font('bold', 44), fill=rgb(c2), anchor='la')
            for k, ln in enumerate(ls): d.text((460, y + 74 + k * 62), ln, font=f, fill=rgb(INK), anchor='la')
            y += bh + 30
    elif t == 'check3':
        header(b['head']); y = 250
        for i, (word, sub, c2) in enumerate(b['items']):
            on = i < stage
            d.rounded_rectangle([60, y, w - 60, y + 260], 50, fill=mix(c2, 0.86) if on else rgb('#F5F8FA'))
            d.rounded_rectangle([110, y + 60, 250, y + 200], 30, fill=rgb(c2) if on else rgb('#FFFFFF'), outline=rgb(c2), width=10)
            if on: d.line([(140, y + 130), (172, y + 165), (225, y + 95)], fill=rgb('#FFFFFF'), width=18, joint='curve')
            d.text((310, y + 95), word, font=font('display', 96), fill=rgb(c2) if on else rgb('#9AA6B2'), anchor='lm')
            if on: d.text((310, y + 190), sub, font=font('body', 54), fill=rgb(INK), anchor='lm')
            y += 300
    elif t == 'post':
        header(b['head']); x0, x1, y0 = 330, w - 330, 220
        d.rounded_rectangle([x0, y0, x1, h - 40], 40, fill=rgb('#FFFFFF'), outline=rgb('#C9D3DD'), width=6)
        d.ellipse([x0 + 40, y0 + 35, x0 + 140, y0 + 135], fill=rgb(cast['kid']['color']))
        d.text((x0 + 90, y0 + 85), re.sub(r'[^A-Za-z]', '', b['user'].format(kidlow=cast['kid']['name'].lower()))[:1].upper(), font=font('display', 60), fill=rgb('#FFFFFF'), anchor='mm')
        d.text((x0 + 170, y0 + 85), b['user'].format(kidlow=cast['kid']['name'].lower()), font=font('bold', 52), fill=rgb(INK), anchor='lm')
        fs_ = 80 if b.get('plain') else 58; f = font('bold' if b.get('plain') else 'body', fs_); ls = wrap(d, b['text'], f, x1 - x0 - 100)
        for k, ln in enumerate(ls): d.text((x0 + 50, y0 + 190 + k * int(fs_ * 1.2)), ln, font=f, fill=rgb(INK), anchor='la')
        py = y0 + 210 + len(ls) * int(fs_ * 1.2)
        if b.get('comment'):
            d.line([(x0 + 40, py + 10), (x1 - 40, py + 10)], fill=rgb('#D3DCE3'), width=4)
            d.rounded_rectangle([x0 + 50, py + 50, x1 - 50, py + 230], 30, fill=rgb('#F1F4F8'))
            d.text((x0 + 90, py + 95), b['comment'][0], font=font('bold', 48), fill=rgb('#5A6874'), anchor='lm')
            d.text((x0 + 90, py + 170), b['comment'][1], font=font('body', 52), fill=rgb(INK), anchor='lm')
        elif not b.get('plain'): d.rounded_rectangle([x0 + 50, py, x1 - 50, h - 160], 30, fill=rgb('#FFF1D6'))
        for k, (bx, c2) in enumerate(() if b.get('comment') or b.get('plain') else ((x0 + 260, '#FF6B6B'), (x0 + 420, '#5B8DEF'), (x0 + 580, '#2E9363'), (x1 - 300, '#E9B21B'))):
            by = py + 110 + (k % 2) * 40; d.ellipse([bx - 55, by - 70, bx + 55, by + 70], fill=rgb(c2)); d.line([(bx, by + 70), (bx + 10, by + 200)], fill=rgb('#8A95A1'), width=5)
        if not b.get('comment') and not b.get('plain'): d.text((x0 + 50, h - 100), '12 likes  ·  3 comments  ·  Share', font=font('bold', 46), fill=rgb('#5A6874'), anchor='lm')
        if stage >= 1:
            st = Image.new('RGBA', (1100, 420), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
            sd.rounded_rectangle([10, 10, 1090, 410], 40, fill=rgb('#FFFFFF', 235), outline=rgb('#C2412F'), width=18)
            vf = 150
            while sd.textlength(b['verdict'][0], font=font('display', vf)) > 980: vf -= 6
            sd.text((550, 150), b['verdict'][0], font=font('display', vf), fill=rgb('#C2412F'), anchor='mm')
            for k, ln in enumerate(wrap(sd, b['verdict'][1], font('bold', 52), 980)): sd.text((550, 290 + k * 60), ln, font=font('bold', 52), fill=rgb(INK), anchor='mm')
            st = st.rotate(-8, expand=True, resample=Image.BICUBIC); im.alpha_composite(st, (w // 2 - st.width // 2, (int(h * .76) if b.get('comment') else int(h * .8) if b.get('plain') else int(h * .68)) - st.height // 2))
    elif t == 'pics':
        header(b['head']); pics_board(im, d, b, stage, col, w, h, 210)
    elif t == 'recap':
        header(b['head']); y = 250
        for i, text in enumerate(b['items'][:stage]):
            d.ellipse([70, y, 180, y + 110], fill=rgb(col)); d.text((125, y + 55), str(i + 1), font=font('display', 64), fill=rgb('#FFFFFF'), anchor='mm')
            f = font('bold', 64); ls = wrap(d, text, f, w - 330)
            for k, ln in enumerate(ls): d.text((230, y + 55 + (k - (len(ls) - 1) / 2) * 72), ln, font=f, fill=rgb(INK), anchor='lm')
            y += 270
    elif t == 'end':
        d.rounded_rectangle([0, 0, w - 1, h - 1], 60, fill=rgb(NAVY))
        d.text((w // 2, 330), 'Now try the challenges!', font=font('display', 120), fill=rgb('#FFFFFF'), anchor='mm')
        d.text((w // 2, 520), f'Lesson {meta["id"]} · {meta["title"]}', font=font('bold', 64), fill=rgb('#C9D3F5'), anchor='mm')
        d.text((w // 2, 720), 'cyberteaches.com', font=font('display', 110), fill=rgb(GOLD), anchor='mm')
        d.text((w // 2, 1180), 'All people, usernames, apps and messages in this video are made up.', font=font('body', 46), fill=rgb('#AEB8D6'), anchor='mm')
    return im.resize((BW, BH), Image.LANCZOS)

# ---------------------------------------------------------------- audio
def eleven(text, c, fn):
    """ElevenLabs text to speech (24 kHz PCM). The API key comes from ELEVEN_API_KEY or is added by the network proxy."""
    import urllib.request, soundfile as sf
    body = json.dumps({'text': text, 'model_id': c.get('model', 'eleven_multilingual_v2'),
                       'voice_settings': c.get('settings', {'stability': 0.45, 'similarity_boost': 0.8, 'style': 0.35, 'use_speaker_boost': True})}).encode()
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{c["eleven"]}?output_format=pcm_24000', data=body,
                                 headers={'xi-api-key': os.environ.get('ELEVEN_API_KEY', 'proxy'), 'Content-Type': 'application/json'})
    pcm = urllib.request.urlopen(req, timeout=120).read()
    a = np.frombuffer(pcm, dtype='<i2').astype('float32') / 32768
    if c.get('robot'): a = robotize(a)
    sf.write(fn, a, SR)

def pitch(a, f):
    """Raise the voice pitch by factor f without changing its speed (ffmpeg asetrate + atempo)."""
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={int(SR * f)},aresample={SR},atempo={1 / f:.4f}',
                        '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], input=a.astype('float32').tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype='float32').copy()

def robotize(a):
    """Light robot effect: ring modulation + a short metallic echo, mixed with the dry voice so words stay clear."""
    t = np.arange(len(a)) / SR; ring = a * np.sin(2 * np.pi * 55 * t)
    d = int(SR * 0.012); echo = np.zeros_like(a); echo[d:] = a[:-d]
    y = 0.6 * a + 0.45 * ring + 0.25 * echo
    return (y / (np.max(np.abs(y)) or 1) * 0.9).astype('float32')

def tts_lines(lines, cast, cache_dir):
    from kokoro_onnx import Kokoro
    import soundfile as sf
    kd = os.environ.get('KOKORO_DIR', '/tmp/tts'); k = None; out = []
    os.makedirs(cache_dir, exist_ok=True)
    for i, (who, text) in enumerate(lines):
        c = cast[who]; vid = c.get('eleven') or c['voice']
        fn = os.path.join(cache_dir, f'{vid}-' + hashlib.md5(repr((text, c.get("speed"), c.get("settings"), c.get("robot"))).encode()).hexdigest()[:12] + '.wav')
        if not os.path.exists(fn) and c.get('eleven'): eleven(text, c, fn)
        if not os.path.exists(fn):
            k = k or Kokoro(os.path.join(kd, 'kokoro-v1.0.onnx'), os.path.join(kd, 'voices-v1.0.bin'))
            lang = 'en-gb' if c['voice'][0] == 'b' else 'en-us'
            a, sr = k.create(text, voice=c['voice'], speed=c.get('speed', 1.0), lang=lang)
            if c.get('pitch'): a = pitch(a, c['pitch'])
            if c.get('robot'): a = robotize(a)
            sf.write(fn, a, sr)
        a, sr = sf.read(fn, dtype='float32'); assert sr == SR
        nz = np.where(np.abs(a) > 0.01)[0]                       # trim silence at the ends
        if len(nz): a = a[max(0, nz[0] - 600): nz[-1] + 1200]
        out.append(a)
    return out

def load_clips(lines, folder, cast):
    """Clips made by eleven.js: <who>-md5(voiceId|text)[:12].mp3, decoded to 24 kHz mono."""
    v = json.load(open(os.path.join(folder, 'voices.json'))); out = []
    for who, text in lines:
        f = os.path.join(folder, f'{who}-' + hashlib.md5((v[who]['id'] + '|' + text).encode()).hexdigest()[:12] + '.mp3')
        p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], capture_output=True, check=True)
        a = np.frombuffer(p.stdout, dtype='float32').copy()
        if cast[who].get('robot') and os.environ.get('ROBOT_FX') == '1': a = robotize(a)
        nz = np.where(np.abs(a) > 0.01)[0]
        if len(nz): a = a[max(0, nz[0] - 600): nz[-1] + 1200]
        out.append(a)
    return out

def music(n):
    """Original soft background loop: warm pad chords + a light plucked arpeggio (C, Am, F, G), quiet."""
    bpm = 92; beat = 60 / bpm; bar = 4 * beat
    chords = [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]]
    loop_len = int(bar * 2 * 4 * SR); t = np.arange(loop_len) / SR; out = np.zeros(loop_len, dtype='float32')
    for ci, ch in enumerate(chords):
        i0 = int(ci * 2 * bar * SR); i1 = int((ci + 1) * 2 * bar * SR); tt = t[: i1 - i0]
        env = np.minimum(1, tt / 0.6) * np.minimum(1, (tt[-1] - tt) / 0.6)
        for f in ch: out[i0:i1] += 0.035 * np.sin(2 * np.pi * f / 2 * tt) * env
        for k in range(16):                                    # eighth-note pluck arpeggio
            f = ch[k % 3] * (2 if k % 4 == 3 else 1); s0 = i0 + int(k * beat / 2 * SR); L = int(0.5 * SR)
            pt = np.arange(L) / SR; seg = 0.03 * np.sin(2 * np.pi * f * pt) * np.exp(-pt * 7)
            out[s0:s0 + L] += seg[: max(0, min(L, loop_len - s0))]
    reps = int(np.ceil(n / loop_len)) + 1
    return np.tile(out, reps)[:n] * 0.8

def pop():
    t = np.arange(int(0.09 * SR)) / SR; f = 500 + 900 * t / t[-1]
    return (0.12 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30)).astype('float32')

def whoosh():
    n = int(0.45 * SR); rng = np.random.default_rng(3); x = rng.standard_normal(n).astype('float32')
    k = np.linspace(40, 4, n).astype(int); y = np.zeros(n, dtype='float32'); acc = 0.0
    for i in range(n): acc += (x[i] - acc) / k[i]; y[i] = acc      # sweeping low-pass
    env = np.sin(np.pi * np.arange(n) / n) ** 2
    return (y * env * 0.5 / (np.max(np.abs(y)) or 1)).astype('float32')

def chime(notes, dur=0.18):
    out = []
    for f in notes:
        t = np.arange(int(SR * dur)) / SR; out.append((np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 9) * .18)
    return np.concatenate(out).astype('float32')

def caption_chunks(text, start, dur):
    parts = [p.strip() for p in re.split(r'(?<=[.?!])\s+', text) if p.strip()]
    chunks = []
    for p in parts:
        while len(p) > 90:
            cut = p.rfind(', ', 0, 90); cut = cut + 1 if cut > 30 else p.rfind(' ', 0, 90)
            chunks.append(p[:cut].strip()); p = p[cut:].strip()
        chunks.append(p)
    merged = []                                                    # join short pieces
    for ch in chunks:
        if merged and len(merged[-1]) + len(ch) < 80: merged[-1] += ' ' + ch
        else: merged.append(ch)
    total = sum(len(c) for c in merged); t = start; res = []
    for ch in merged:
        d = dur * len(ch) / total; res.append((t, t + d, ch)); t += d
    return res

# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('lesson'); ap.add_argument('--cast', default='A'); ap.add_argument('--out', default='/tmp/digcit-video')
    ap.add_argument('--lines', action='store_true', help='write lines/<id>.json for eleven.js and stop')
    ap.add_argument('--audio', default='', help='folder of ElevenLabs clips made by eleven.js (audio/<id>)')
    ap.add_argument('--seconds', type=float, default=0, help='render only the first N seconds (preview)')
    ap.add_argument('--skip-missing', action='store_true', help='leave out lines whose ElevenLabs clip is missing (e.g. jokes not recorded yet)')
    ap.add_argument('--export3d', default='', help='write timeline, boards, captions and audio to this folder for the 3D renderer (3d/render.js)')
    a = ap.parse_args()
    meta = json.load(open(os.path.join(HERE, 'scripts', a.lesson + '.json'))); cast = CASTS[a.cast]; course = use_course(meta.get('course')); global FAST; FAST = meta.get('pace') == 'fast'
    names = {'kid': cast['kid']['name'], 'helper': cast['helper']['name']}
    os.makedirs(a.out, exist_ok=True)
    flat = [(sc_i, ln[0], ln[1].format(**names), ln[2] if len(ln) > 2 else None) for sc_i, sc in enumerate(meta['scenes']) for ln in sc['lines']]
    # a line with a 4th item "laugh" ends a joke: a short robot chuckle (sfx/chuckle.wav, made by sfx/make_laugh_options.py) plays after it
    laughs = {i for i, ln in enumerate(ln for sc in meta['scenes'] for ln in sc['lines']) if len(ln) > 3 and ln[3] == 'laugh'}
    if a.lines:
        os.makedirs(os.path.join(HERE, 'lines'), exist_ok=True)
        json.dump([{'who': w, 'text': t} for _, w, t, _ in flat], open(os.path.join(HERE, 'lines', a.lesson + '.json'), 'w'), indent=1)
        print('wrote lines', len(flat)); return
    if a.audio and a.skip_missing:
        vj = json.load(open(os.path.join(a.audio, 'voices.json')))
        has = lambda w, t: os.path.exists(os.path.join(a.audio, f'{w}-' + hashlib.md5((vj[w]['id'] + '|' + t).encode()).hexdigest()[:12] + '.mp3'))
        n0 = len(flat); flat = [x for x in flat if has(x[1], x[2])]; print(f'skipping {n0 - len(flat)} lines with no clip', file=sys.stderr)
    if a.audio: clips = load_clips([(w, t) for _, w, t, _ in flat], a.audio, cast)
    else: clips = tts_lines([(w, t) for _, w, t, _ in flat], cast, os.path.join(a.out, 'tts-cache'))
    # timeline
    t = 1.2; events = []; scene_at = []; k = 0
    for sc_i, sc in enumerate(meta['scenes']):
        scene_at.append(t); t += 0.35 if FAST else 0.5
        while k < len(flat) and flat[k][0] == sc_i:
            _, who, text, show = flat[k]; dur = len(clips[k]) / SR
            events.append(dict(who=who, text=text, show=show, start=t, end=t + dur, clip=clips[k], scene=sc_i, laugh=k in laughs)); t += dur + (0.24 if FAST else 0.38)
            if k in laughs: t += 0.55
            k += 1
        t += sc.get('hold', 0.4 if FAST else 0.6)
    total = t + 0.5
    if a.seconds: total = min(total, a.seconds)
    audio = np.zeros(int(total * SR) + SR, dtype='float32')
    def put(x, at):
        i = int(at * SR); j = min(len(audio), i + len(x));
        if i < len(audio): audio[i:j] += x[:j - i]
    put(chime([523, 659, 784]), 0.2)
    for e in events: put(e['clip'], e['start'])
    import soundfile as _sf
    for n_, e in enumerate([e for e in events if e['laugh']]):
        lf = os.path.join(HERE, 'sfx', 'chuckle.wav')     # Kevin's pick 2026-12-21: short robot chuckle beeps (option 4)
        if os.path.exists(lf): put(_sf.read(lf, dtype='float32')[0] * 0.7, e['end'] + 0.05)
    put(chime([784, 659, 1047]), scene_at[-1] + 0.2)
    # mouth levels per frame from loudness
    def env(e):
        x = e['clip']; n = int(SR / FPS); fr = [float(np.sqrt(np.mean(x[i:i + n] ** 2))) for i in range(0, len(x), n)]
        m = max(fr) or 1; return [0 if v < m * .12 else 1 if v < m * .35 else 2 if v < m * .6 else 3 for v in fr]
    for e in events: e['env'] = env(e)
    # board stages: a list of (time, scene, stage)
    marks = []
    for sc_i, at in enumerate(scene_at):
        marks.append((at, sc_i, 0))
    for e in events:
        if e['show'] is not None: marks.append((e['start'], e['scene'], e['show']))
    marks.sort(key=lambda m: m[0])
    board_cache = {}
    def board(sc_i, st):
        if (sc_i, st) not in board_cache: board_cache[(sc_i, st)] = board_img(meta['scenes'][sc_i]['board'], st, meta, cast)
        return board_cache[(sc_i, st)]
    # captions + srt
    caps = [(s, e2, ev['who'], txt) for ev in events for (s, e2, txt) in caption_chunks(ev['text'], ev['start'], ev['end'] - ev['start'])]
    def ts(x): return f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(x % 1 * 1000):03d}'
    base = os.path.join(a.out, f'lesson-{meta["id"]}-{a.cast}')
    with open(base + '.srt', 'w') as f:
        for i, (s, e2, who, txt) in enumerate(caps): f.write(f'{i + 1}\n{ts(s)} --> {ts(e2)}\n{names[who]}: {txt}\n\n')
    cap_cache = {}
    def cap_img(who, txt):
        if (who, txt) not in cap_cache:
            im = Image.new('RGBA', (1700, 150), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
            d.rounded_rectangle([0, 0, 1699, 149], 40, fill=rgb(NAVY, 235))
            nm = names[who] + ':'; fn = font('bold', 44); d.text((40, 75), nm, font=fn, fill=rgb(cast[who]['color']), anchor='lm')
            x0 = 60 + d.textlength(nm, font=fn); f = font('body', 44); ls = wrap(d, txt, f, 1700 - x0 - 40)
            for k, ln in enumerate(ls[:2]): d.text((x0, 75 + (k - (min(2, len(ls)) - 1) / 2) * 54), ln, font=f, fill=rgb('#FFFFFF'), anchor='lm')
            cap_cache[(who, txt)] = im
        return cap_cache[(who, txt)]
    # background
    bg = Image.new('RGBA', (W, H)); bd = ImageDraw.Draw(bg); c1, c2 = rgb(cast['wall'][0]), rgb(cast['wall'][1])
    for y in range(H): bd.line([(0, y), (W, y)], fill=tuple(round(c1[i] + (c2[i] - c1[i]) * y / H) for i in range(3)) + (255,))
    bd.rectangle([0, 860, W, H], fill=rgb(cast['floor'])); bd.rectangle([0, 856, W, 866], fill=mix(cast['floor'], .25, '#000000'))
    bd.text((40, 34), 'CyberTeaches', font=font('display', 38), fill=rgb(NAVY), anchor='la')
    bd.text((W - 40, 40), f'{COURSE_NAME} · Lesson {meta["id"]}', font=font('bold', 32), fill=rgb('#5A6874'), anchor='ra')
    actors = {'kid': Actor(cast['kid'], 'left'), 'helper': Actor(cast['helper'], 'right')}
    pos = {'kid': (40, 300), 'helper': (W - 40 - CW, 300)}
    rnd = random.Random(7); blinks = {w: sorted(rnd.uniform(0, total) for _ in range(int(total / 3.2))) for w in actors}
    bx, by = (W - BW) // 2, 120
    shadow = Image.new('RGBA', (BW + 80, BH + 80), (0, 0, 0, 0)); ImageDraw.Draw(shadow).rounded_rectangle([40, 50, BW + 40, BH + 40], 34, fill=(20, 33, 43, 60))
    shadow = shadow.filter(ImageFilter.GaussianBlur(16))
    ff = None if a.export3d else subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', base + '.f32', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
                           '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-shortest', '-movflags', '+faststart', base + '.mp4'], stdin=subprocess.PIPE)
    # ---- music bed + sound effects
    if not os.environ.get('NO_MUSIC'):
        mus = music(len(audio)); duck = np.ones(len(audio), dtype='float32')
        for e in events:
            i, j = int((e['start'] - 0.15) * SR), int((e['end'] + 0.15) * SR); duck[max(0, i):j] = 0.35
        duck = np.convolve(duck, np.ones(2400) / 2400, mode='same').astype('float32')
        audio[:len(mus)] += mus * duck
    for (t0, sc_i, st) in marks:
        if st == 0 and sc_i > 0: put(whoosh(), t0 - 0.05)
        elif st > 0: put(pop(), t0)
    audio[:int(total * SR)].tofile(base + '.f32')
    if a.export3d:
        X = a.export3d; os.makedirs(X, exist_ok=True)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', base + '.f32', os.path.join(X, 'audio.wav')], check=True); os.remove(base + '.f32')
        bfiles = {}
        for (t0, sc_i, st) in marks:
            if (sc_i, st) not in bfiles:
                fn = f'board-{sc_i}-{st}.png'; board(sc_i, st).save(os.path.join(X, fn)); bfiles[(sc_i, st)] = fn
        cfiles = {}
        for (s0, e2, who, txt) in caps:
            if (who, txt) not in cfiles:
                fn = f'cap-{len(cfiles)}.png'; cap_img(who, txt).save(os.path.join(X, fn)); cfiles[(who, txt)] = fn
        json.dump(dict(id=meta['id'], title=meta['title'], unit=meta['unit'], fps=FPS, total=total, scene_at=scene_at,
                       board_size=[BW, BH], unit_color=UNIT_COLORS[meta['unit']], poster=course['poster'], course=COURSE_NAME,
                       events=[dict(who=e['who'], text=e['text'], show=e['show'], scene=e['scene'], start=e['start'], end=e['end'], env=e['env'], laugh=e['laugh']) for e in events],
                       marks=[[t0, sc_i, st, bfiles[(sc_i, st)], meta['scenes'][sc_i]['board']['type']] for (t0, sc_i, st) in marks],
                       caps=[[s0, e2, cfiles[(who, txt)]] for (s0, e2, who, txt) in caps]), open(os.path.join(X, 'timeline.json'), 'w'))
        shutil.copy(base + '.srt', os.path.join(X, 'captions.srt'))
        print('exported', X, f'{total:.1f}s'); return
    # ---- board transitions: new items pop in, scenes slide
    def ease_back(u): u = min(1, max(0, u)); return 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2
    def ease_io(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
    pop_cache = {}
    def pops(mi):
        """For a stage change in the same scene: the regions that are new (blank before), to pop in."""
        if mi in pop_cache: return pop_cache[mi]
        A = np.asarray(board(marks[mi - 1][1], marks[mi - 1][2]).convert('RGB'), dtype='int16')
        B = np.asarray(board(marks[mi][1], marks[mi][2]).convert('RGB'), dtype='int16')
        diff = np.abs(A - B).sum(2) > 40; g = 10; gh, gw = BH // g, BW // g
        grid = diff[:gh * g, :gw * g].reshape(gh, g, gw, g).any(axis=(1, 3))
        seen = np.zeros_like(grid); comps = []
        for y in range(gh):
            for x in range(gw):
                if grid[y, x] and not seen[y, x]:
                    st_ = [(y, x)]; seen[y, x] = 1; ys, xs = [], []
                    while st_:
                        cy, cx_ = st_.pop(); ys.append(cy); xs.append(cx_)
                        for dy in (-2, -1, 0, 1, 2):
                            for dx in (-2, -1, 0, 1, 2):
                                ny, nx = cy + dy, cx_ + dx
                                if 0 <= ny < gh and 0 <= nx < gw and grid[ny, nx] and not seen[ny, nx]: seen[ny, nx] = 1; st_.append((ny, nx))
                    comps.append((min(xs) * g, min(ys) * g, (max(xs) + 1) * g, (max(ys) + 1) * g))
        out = []
        for (x0, y0, x1, y1) in comps:
            if (x1 - x0) * (y1 - y0) < 900: continue
            if A[y0:y1, x0:x1].std() < 28: out.append((x0, y0, x1, y1))     # was (nearly) empty before: a new item
        pop_cache[mi] = out; return out
    def board_frame(tt, mi):
        t0, sc_i, st = marks[mi]; u = tt - t0
        cur = board(sc_i, st)
        if mi == 0: return cur, 0
        p_sc, p_st = marks[mi - 1][1], marks[mi - 1][2]; prev = board(p_sc, p_st)
        if p_sc != sc_i:                                    # scene change: slide
            if u >= 0.55: return cur, 0
            k = ease_io(u / 0.55); return (prev, cur, k), 1
        if u >= 0.45: return cur, 0
        regs = pops(mi); base = cur.copy()
        for (x0, y0, x1, y1) in regs: base.paste(prev.crop((x0, y0, x1, y1)), (x0, y0))
        img = Image.blend(prev, base, ease_io(u / 0.2))
        for (x0, y0, x1, y1) in regs:
            sc = 0.55 + 0.45 * ease_back(u / 0.4); crop = cur.crop((x0, y0, x1, y1))
            cw_, ch_ = max(1, int(crop.width * sc)), max(1, int(crop.height * sc)); cr = crop.resize((cw_, ch_), Image.BILINEAR)
            al = cr.getchannel('A').point(lambda v: int(v * min(1, u / 0.15)))
            cr.putalpha(al); img.alpha_composite(cr, ((x0 + x1 - cw_) // 2, (y0 + y1 - ch_) // 2))
        return img, 0
    nfr = int(total * FPS); mi = 0
    hops = {id(e): e['start'] for e in events if e['who'] == 'kid' and '!' in e['text']}
    for fi in range(nfr):
        tt = fi / FPS; fr = bg.copy()
        while mi + 1 < len(marks) and marks[mi + 1][0] <= tt: mi += 1
        bimg, sliding = board_frame(tt, mi)
        if sliding:
            prev, cur, k = bimg
            fr.alpha_composite(prev, (int(bx - k * (bx + BW)), by)); fr.alpha_composite(cur, (int(bx + (1 - k) * (W - bx)), by))
        else:
            fr.alpha_composite(shadow, (bx - 40, by - 40)); fr.alpha_composite(bimg, (bx, by))
        speaking = next((e for e in events if e['start'] <= tt < e['end']), None)
        last = next((e for e in reversed(events) if e['end'] <= tt), None)
        for w, act in actors.items():
            mouth = 0; gesture = False; oy = 0; tilt = 0; expr = 'normal'
            other = speaking and speaking['who'] != w
            if speaking and speaking['who'] == w:
                ix = int((tt - speaking['start']) * FPS); mouth = speaking['env'][min(ix, len(speaking['env']) - 1)]
                gesture = speaking['show'] is not None or (w == 'kid' and speaking['text'].endswith('!'))
                txt = speaking['text']
                expr = 'wow' if re.match(r'(Oof|Uh oh|Wait|Whoa)', txt) else 'question' if txt.rstrip().endswith('?') else 'happy' if '!' in txt else 'normal'
                oy = -abs(math.sin(tt * 5)) * 5; tilt = 2.5 * math.sin(tt * 2.1) * (1 if w == 'kid' else -1)
                if id(speaking) in hops:
                    hu = (tt - hops[id(speaking)]) / 0.45
                    if 0 <= hu <= 1: oy -= 45 * math.sin(math.pi * hu)
            elif other:
                if '!' in speaking['text'] and tt - speaking['start'] > 0.8: expr = 'happy'
                oy = -abs(math.sin(tt * 1.6)) * 3                       # listening nod
            elif last and tt - last['end'] < 0.35 and last['who'] == w and '!' in last['text']: expr = 'happy'
            if tt >= scene_at[-1]:                                   # end card: both wave
                expr = 'happy'; gesture = True; tilt = 5 * math.sin(tt * 7); mouth = 0
            if act.c['kind'] == 'robot': oy += math.sin(tt * 2.2) * 10
            blink = any(0 <= tt - b < 0.13 for b in blinks[w])
            sx, sy = pos[w]
            if tt < 1.1:                                             # entrance: Jay walks in, Bit flies in
                k = ease_io(tt / 1.1); sx += int((1 - k) * (-520 if w == 'kid' else 520))
                if w == 'kid': oy -= abs(math.sin(tt * 9)) * 18
            if act.c['kind'] == 'robot':
                sh = Image.new('RGBA', (220, 40), (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([0, 0, 220, 40], fill=(20, 33, 43, int(50 - oy * 2)))
                fr.alpha_composite(sh, (sx + CW // 2 - 110, 880))
            fr.alpha_composite(act.sprite(mouth, blink, gesture, expr, tilt), (sx, int(sy + oy)))
        # gentle camera: slow push-in during each scene, centered on the board
        sc_start = scene_at[marks[mi][1]]; z = 1 + 0.025 * ease_io((tt - sc_start) / 12)
        if z > 1.001:
            cw_, ch_ = int(W / z), int(H / z); x0 = (W - cw_) // 2; y0 = int((H - ch_) * 0.35)
            fr = fr.crop((x0, y0, x0 + cw_, y0 + ch_)).resize((W, H), Image.BILINEAR)
        cap = next((c for c in caps if c[0] <= tt < c[1]), None)
        if cap: fr.alpha_composite(cap_img(cap[2], cap[3]), ((W - 1700) // 2, 910))
        ff.stdin.write(fr.convert('RGB').tobytes())
        if fi % 300 == 0: print(f'  frame {fi}/{nfr}', file=sys.stderr, flush=True)
    ff.stdin.close(); ff.wait(); os.remove(base + '.f32')
    print(base + '.mp4', f'{total:.1f}s')

if __name__ == '__main__':
    main()
