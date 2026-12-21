# Opening title card = the video's thumbnail frame: 3D still of Jay and Bit + big lesson title.
import sys; from PIL import Image, ImageDraw, ImageFont, ImageFilter
bg, out, lesson, title, course, color = sys.argv[1:7]
F = '/tmp/vid/fonts/'; disp = lambda s: ImageFont.truetype(F + 'bricolage-grotesque-latin-744f1255.ttf', s); bold = lambda s: ImageFont.truetype(F + 'atkinson-hyperlegible-latin-16709f93.ttf', s)
im = Image.open(bg).convert('RGBA'); W, H = im.size
d = ImageDraw.Draw(im)
# measure title, wrap to 2 lines max
f = disp(170); words = title.split(); lines = [title]
if d.textlength(title, font=f) > 1000:
    best = None
    for i in range(1, len(words)):
        a, b = ' '.join(words[:i]), ' '.join(words[i:]); m = max(d.textlength(a, font=f), d.textlength(b, font=f))
        if best is None or m < best[0]: best = (m, [a, b])
    lines = best[1]
    while max(d.textlength(l, font=f) for l in lines) > 1000: f = disp(f.size - 10)
cw = int(max(d.textlength(l, font=f) for l in lines)) + 140; ch = 250 + len(lines) * int(f.size * 1.05)
cw = max(cw, 1060); ch = max(ch, 520); x0, y0 = (W - cw) // 2, 250
sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle([x0 + 10, y0 + 24, x0 + cw + 10, y0 + ch + 24], 50, fill=(20, 30, 50, 110))
im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(18))); d = ImageDraw.Draw(im)
d.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], 50, fill=color, outline='#FFFFFF', width=10)
pill = f'LESSON {lesson}'; pf = bold(58); pw = d.textlength(pill, font=pf) + 80
d.rounded_rectangle([W // 2 - pw / 2, y0 - 45, W // 2 + pw / 2, y0 + 45], 45, fill='#E9B21B'); d.text((W // 2, y0), pill, font=pf, fill='#111A33', anchor='mm')
for i, l in enumerate(lines): d.text((W // 2, y0 + (ch - 120 - len(lines) * f.size * 1.05) / 2 + 30 + i * f.size * 1.05), l, font=f, fill='#FFFFFF', anchor='mt')
d.text((W // 2, y0 + ch - 75), f'{course}  ·  CyberTeaches', font=bold(60), fill='#FFFFFF', anchor='mm')
im.convert('RGB').save(out, quality=95)
