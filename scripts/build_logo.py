"""Gera o logo PrideFly (SVG em paths, sem dependência de fontes)."""
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import os

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'brand')
FONT = '/usr/share/fonts/truetype/sand-box/google/Fraunces/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf'
NAVY = '#1E1442'
STRIPES = ['#E40303', '#FF8C00', '#FFED00', '#008026', '#004DFF', '#750787']

# Avião visto de cima, a apontar para cima, numa caixa 100x100; depois rodado 45° (a subir para a direita).
PLANE = ('M50 3 C55.5 3 57.5 9 57.5 16 L57.5 37 L94 58.5 L94 67 L57.5 56.5 L57.5 77 L69 86 L69 93 '
         'L50 87.5 L31 93 L31 86 L42.5 77 L42.5 56.5 L6 67 L6 58.5 L42.5 37 L42.5 16 C42.5 9 44.5 3 50 3 Z')

def mark(uid, outline=None):
    """Símbolo: avião recortado numa bandeira arco-íris (faixas horizontais no ecrã)."""
    # faixas distribuídas pela altura real do avião rodado (y 9,5–90,4), com as pontas um pouco mais altas
    edges = [9.0, 25.5, 37.5, 49.5, 61.5, 73.5, 91.0]
    bands = ''.join(f'<rect x="-10" y="{edges[i]}" width="120" height="{edges[i+1]-edges[i]+0.3}" fill="{c}"/>' for i, c in enumerate(STRIPES))
    stroke = f'<path d="{PLANE}" transform="translate(3.4 -3.4) rotate(45 50 50)" fill="none" stroke="{outline}" stroke-width="2.2" stroke-linejoin="round"/>' if outline else ''
    return (f'<defs><clipPath id="pf-{uid}"><path d="{PLANE}" transform="translate(3.4 -3.4) rotate(45 50 50)"/></clipPath></defs>'
            f'<g clip-path="url(#pf-{uid})">{bands}</g>{stroke}')

def text_path(text, size):
    f = TTFont(FONT)
    f = instancer.instantiateVariableFont(f, {'wght': 700, 'opsz': 72, 'SOFT': 50, 'WONK': 0})
    gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
    s = size / upm; x = 0; paths = []
    for ch in text:
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, 0)))
        paths.append(pen.getCommands())
        x += gs[g].width * s
    return ' '.join(paths), x

def write(name, body, w, h):
    with open(os.path.join(OUT, name), 'w') as fh:
        fh.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="PrideFly">{body}</svg>\n')

# Símbolo (fundo transparente): versão com contorno navy para fundos claros, contorno branco para escuros, e sem contorno.
write('pridefly-mark.svg', mark('m'), 100, 100)
write('pridefly-mark-light.svg', mark('ml', NAVY), 100, 100)
write('pridefly-mark-dark.svg', mark('md', '#FFFFFF'), 100, 100)

# Logótipo horizontal: símbolo + "PrideFly"
d, tw = text_path('PrideFly', 64)
W = 100 + 18 + tw + 6; H = 100
for suffix, color in (('', NAVY), ('-white', '#FFFFFF')):
    body = mark('l' + suffix) + f'<path d="{d}" transform="translate(118 72)" fill="{color}"/>'
    write(f'pridefly-logo{suffix}.svg', body, round(W), H)

# Favicon: símbolo num quadrado navy arredondado
fav = (f'<rect width="100" height="100" rx="22" fill="{NAVY}"/><g transform="translate(8 8) scale(.84)">{mark("f", "#FFFFFF")}</g>')
write('favicon.svg', fav, 100, 100)
print('ok', round(W))
