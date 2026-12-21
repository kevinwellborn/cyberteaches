import json, os
import os.path as _p; PICS = _p.join(_p.dirname(_p.abspath(__file__)), '..', 'pics')
OUT = _p.join(_p.dirname(_p.abspath(__file__)), '..', 'scripts')
R, B, V, T, O, G, GR = '#C2417A', '#3B5BDB', '#7A4FD0', '#0E7C86', '#D97E16', '#2E9363', '#5A6874'
def K(text, show=None, laugh=False): return ['kid', text, show] + (['laugh'] if laugh else [])
def H(text, show=None, laugh=False): return ['helper', text, show] + (['laugh'] if laugh else [])
def it(img, label, color=None, tag=None, col=None):
    d = {'img': img, 'label': label}
    if color: d['color'] = color
    if tag: d['tag'] = tag
    if col is not None: d['col'] = col
    return d
def P(head, *items, cols=None): b = {'type': 'pics', 'head': head, 'items': list(items)}; b.update({'cols': cols} if cols else {}); return b
def sc(board, *lines): return {'board': board, 'lines': [l[:2] + ([l[2]] if l[2] is not None or len(l) > 3 else []) + l[3:] for l in lines]}
def lesson(id, title, scenes):
    unit = int(id.split('.')[0]); scenes = [sc({'type': 'title'}, *scenes[0])] + scenes[1:] + [{'board': {'type': 'end'}, 'lines': []}]
    for s in scenes:
        b = s['board']
        for x in b.get('items', []) if b['type'] == 'pics' else []:
            for im in (x['img'] if isinstance(x['img'], list) else [x['img']]): assert os.path.exists(f'{PICS}/{im}.png'), (id, im)
        n = len(b.get('items', b.get('msgs', [])))
        for l in s['lines']:
            if len(l) > 2 and l[2] is not None: assert 1 <= l[2] <= max(n, 1), (id, l)
    d = {'id': id, 'course': 'aifound', 'title': title, 'unit': unit, 'pace': 'fast', 'scenes': scenes}
    json.dump(d, open(f'{OUT}/aif-{id}.json', 'w'), indent=1, ensure_ascii=False)
    chars = sum(len(l[1]) for s in scenes for l in s['lines']); print(id, title, chars, 'chars,', sum(1 for s in scenes for l in s['lines'] if 'laugh' in l), 'jokes')
