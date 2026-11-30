"""Build the five brand directions (symbol, wordmark, color theme) for selection.

Usage:  python build_options.py <fonts_dir> <out_dir>
Writes one folder per option with symbol and lockup SVGs, plus options.svg (the comparison sheet).
"""
import os
import sys

from outline import text_path

FONTS, OUT = sys.argv[1], sys.argv[2]
F = lambda *p: os.path.join(FONTS, *p)
LABEL = F("schibstedgrotesk", "SchibstedGrotesk[wght].ttf")


def mask(uid, cut):
    return (f'<defs><mask id="{uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">'
            f'<rect width="64" height="64" fill="#fff"/>{cut}</mask></defs>')


# ---- five symbols, each on a 64x64 grid: fn(ink, accent, uid) -> markup ----
def sym_bean_node(ink, acc, uid):
    cut = ('<g transform="rotate(28 32 32)"><path d="M33.5 4.5C40 17 24.5 23.5 32 32C39.5 40.5 24 47 30.5 59.5" '
           'fill="none" stroke="#000" stroke-width="4.2"/></g><circle cx="32" cy="32" r="9.4" fill="#000"/>')
    return (mask(uid, cut) + f'<g mask="url(#{uid})" fill="{ink}"><ellipse cx="32" cy="32" rx="19.5" ry="27" '
            f'transform="rotate(28 32 32)"/></g><circle cx="32" cy="32" r="5.2" fill="{acc}"/>')


def sym_meander(ink, acc, uid):
    # the bean's crease is one unit of a Greek key: an unbroken line, like a chain of custody
    cut = ('<g transform="rotate(28 32 32)"><path d="M32 3V21.5H41.5V32H22.5V42.5H32V61" fill="none" '
           'stroke="#000" stroke-width="4.4" stroke-linejoin="miter"/></g>')
    return (mask(uid, cut) + f'<g mask="url(#{uid})" fill="{ink}"><ellipse cx="32" cy="32" rx="20" ry="27" '
            f'transform="rotate(28 32 32)"/></g>')


def sym_kappa(ink, acc, uid):
    # lowercase kappa drawn as a circuit: stem, two arms, and a node where they meet
    return (f'<g fill="none" stroke="{ink}" stroke-width="6.5" stroke-linecap="round">'
            f'<path d="M18 13V51"/><path d="M29 32L47 13"/><path d="M29 32L47 51"/></g>'
            f'<circle cx="29" cy="32" r="6.2" fill="{acc}"/>')


def sym_briki(ink, acc, uid):
    # the briki, the long-handled pot Greek coffee is made in
    return (f'<path fill="{ink}" d="M17 19H43L40.2 25.5L45.6 49.5A4 4 0 0 1 41.7 54.4H18.3A4 4 0 0 1 14.4 49.5'
            f'L19.8 25.5Z"/><path d="M41 24L58 9" fill="none" stroke="{ink}" stroke-width="5.4" '
            f'stroke-linecap="round"/><circle cx="30" cy="40" r="5" fill="{acc}"/>')


def sym_omicron(ink, acc, uid):
    # the accented omicron of kafeneio's Greek spelling; also a cup seen from above
    return (f'<circle cx="30" cy="37" r="18" fill="none" stroke="{ink}" stroke-width="7"/>'
            f'<path d="M40 14L48 3" fill="none" stroke="{acc}" stroke-width="6.5" stroke-linecap="round"/>')


OPTIONS = [
    dict(key="a-roast-node", letter="A", name="Roast & Node",
         idea="Bean with a trace line and one node. Clarendon wordmark, like a stencilled coffee sack.",
         sym=sym_bean_node, font=F("besley", "Besley[wght].ttf"), w1=600, w2=700,
         greek=F("gfsdidot", "GFSDidot-Regular.ttf"), fontname="Besley",
         ink="#26160E", acc="#D88018", acc_text="#88470D", paper="#F9FAFC", dark="#170D08", dark_ink="#F9FAFC",
         dark_acc="#EF9D32", support=["#3B2519", "#545F6C", "#1F652F"], theme="Roasted earth, slate, amber"),
    dict(key="b-attic-meander", letter="B", name="Attic Meander",
         idea="Bean whose crease is a Greek key: one unbroken line. Set in Greek Font Society Didot.",
         sym=sym_meander, font=F("gfsdidot", "GFSDidot-Regular.ttf"), w1=None, w2=None,
         greek=F("gfsdidot", "GFSDidot-Regular.ttf"), fontname="GFS Didot",
         ink="#1B1512", acc="#B4532A", acc_text="#9A431F", paper="#FAF9F7", dark="#1B1512", dark_ink="#F4EFE8",
         dark_acc="#E0825A", support=["#5B4A3F", "#8A8378", "#3E6B45"], theme="Black-figure pottery: glaze black, terracotta"),
    dict(key="c-aegean-kappa", letter="C", name="Aegean Kappa",
         idea="The letter kappa drawn as a circuit with a node. Geometric wordmark with true Greek glyphs.",
         sym=sym_kappa, font=F("syne", "Syne[wght].ttf"), w1=600, w2=700,
         greek=F("syne", "Syne[wght].ttf"), fontname="Syne",
         ink="#14202E", acc="#1F5FBF", acc_text="#1B54AA", paper="#FAFBFC", dark="#0E1722", dark_ink="#F4F7FA",
         dark_acc="#6FA4F2", support=["#3A2A20", "#6B7480", "#C9B79C"], theme="Whitewash, deep sea ink, one Aegean blue"),
    dict(key="d-copper-briki", letter="D", name="Copper Briki",
         idea="The briki, the copper pot Greek coffee is brewed in. Bookish, warm serif.",
         sym=sym_briki, font=F("literata", "Literata[opsz,wght].ttf"), w1=600, w2=700,
         greek=F("literata", "Literata[opsz,wght].ttf"), fontname="Literata",
         ink="#20261A", acc="#B5652F", acc_text="#96501F", paper="#FAFAF7", dark="#161B12", dark_ink="#F5F5EF",
         dark_acc="#E08F56", support=["#5E6B3A", "#77786E", "#3B2519"], theme="Copper, olive leaf, marble"),
    dict(key="e-marble-tonos", letter="E", name="Marble Tonos",
         idea="The accented omicron from the Greek spelling, also a cup from above. Set in GFS Neohellenic.",
         sym=sym_omicron, font=F("gfsneohellenic", "GFSNeohellenic.ttf"), w1=None, w2=None,
         greek=F("gfsneohellenic", "GFSNeohellenic.ttf"), fontname="GFS Neohellenic",
         ink="#17120F", acc="#B02A2D", acc_text="#A12629", paper="#F8F8F6", dark="#17120F", dark_ink="#F8F8F6",
         dark_acc="#F0706A", support=["#4A433E", "#8E8A85", "#D9D6D0"], theme="Marble, espresso, one ripe-cherry red"),
]


def wordmark(o, ink, ai, size, x0, base):
    d1, x1, cap, _ = text_path(o["font"], "Kafeneio", size, o["w1"], -0.008, x0, base)
    d2, x2, _, _ = text_path(o["font"], "Ai", size, o["w2"], -0.008, x1 + size * 0.24, base)
    return f'<path fill="{ink}" d="{d1}"/><path fill="{ai}" d="{d2}"/>', x2, cap


def lockup(o, ink, ai, acc, uid, size=48):
    _, _, cap = wordmark(o, ink, ai, size, 0, 0)
    sym, gap = cap * 1.7, cap * 0.5
    text, w, _ = wordmark(o, ink, ai, size, sym + gap, (sym + cap) / 2)
    g = f'<g transform="scale({sym / 64:.5f})">{o["sym"](ink, acc, uid)}</g>'
    return g + text, w + 1, sym


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} {h:.1f}" width="{w:.1f}" '
            f'height="{h:.1f}">{body}</svg>\n')


def save(rel, content):
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(content)


def label(text, size, x, y, fill, wght=400):
    d, _, _, _ = text_path(LABEL, text, size, wght, 0, x, y)
    return f'<path fill="{fill}" d="{d}"/>'


ROW, W = 300, 1560
sheet = [f'<rect width="{W}" height="{ROW * 5 + 20}" fill="#FFFFFF"/>']
for i, o in enumerate(OPTIONS):
    k = o["key"]
    save(f"{k}/symbol.svg", svg(64, 64, o["sym"](o["ink"], o["acc"], "m")))
    body, w, h = lockup(o, o["ink"], o["acc_text"], o["acc"], "m")
    save(f"{k}/lockup-light.svg", svg(w, h, body))
    bodyd, wd, hd = lockup(o, o["dark_ink"], o["dark_acc"], o["dark_acc"], "m")
    save(f"{k}/lockup-dark.svg", svg(wd, hd, bodyd))
    tile = (f'<rect width="64" height="64" rx="14" fill="{o["dark"]}"/><g transform="translate(32 32) scale(.74) '
            f'translate(-32 -32)">{o["sym"](o["dark_ink"], o["dark_acc"], "m")}</g>')
    save(f"{k}/app-icon.svg", svg(64, 64, tile))

    y = i * ROW + 10
    row = [f'<rect x="20" y="{y}" width="{W - 40}" height="{ROW - 16}" rx="10" fill="{o["paper"]}" stroke="#E3E5E8"/>']
    row.append(label(f'{o["letter"]}   {o["name"]}', 22, 44, y + 42, "#111", 600))
    row.append(label(o["idea"], 14, 44, y + 66, "#555"))
    row.append(label(f'Wordmark: {o["fontname"]}.   Theme: {o["theme"]}.', 14, 44, y + 86, "#555"))
    # big symbol
    row.append(f'<g transform="translate(44 {y + 110}) scale({150 / 64:.4f})">{o["sym"](o["ink"], o["acc"], f"s{i}")}</g>')
    # lockup light
    s = 1.05
    body, w, h = lockup(o, o["ink"], o["acc_text"], o["acc"], f"l{i}")
    row.append(f'<g transform="translate(240 {y + 118}) scale({s})">{body}</g>')
    # greek line
    gd, _, _, _ = text_path(o["greek"], "καφενείο", 24, o["w1"], 0.02, 240, y + 232)
    row.append(f'<path fill="{o["ink"]}" opacity=".72" d="{gd}"/>')
    # dark panel with lockup and app icon
    px = 760
    row.append(f'<rect x="{px}" y="{y + 24}" width="470" height="{ROW - 64}" rx="8" fill="{o["dark"]}"/>')
    bodyd, wd, hd = lockup(o, o["dark_ink"], o["dark_acc"], o["dark_acc"], f"d{i}")
    row.append(f'<g transform="translate({px + 34} {y + 58}) scale(.92)">{bodyd}</g>')
    row.append(f'<g transform="translate({px + 34} {y + 150}) scale(1.25)"><rect width="64" height="64" rx="14" '
               f'fill="{o["paper"]}"/><g transform="translate(32 32) scale(.74) translate(-32 -32)">'
               f'{o["sym"](o["ink"], o["acc"], f"i{i}")}</g></g>')
    # sample button on dark
    row.append(f'<rect x="{px + 150}" y="{y + 166}" width="170" height="48" rx="8" fill="{o["dark_acc"]}"/>')
    row.append(label("Save receipt", 16, px + 188, y + 196, o["dark"], 600))
    # swatches
    sx = 1270
    sw = [("Ink", o["ink"]), ("Accent", o["acc"]), ("Paper", o["paper"])] + [("Support", c) for c in o["support"]]
    for j, (nm, c) in enumerate(sw):
        cx, cy = sx + (j % 3) * 88, y + 30 + (j // 3) * 118
        row.append(f'<rect x="{cx}" y="{cy}" width="76" height="76" rx="6" fill="{c}" stroke="#D5D8DC"/>')
        row.append(label(nm, 12, cx, cy + 92, "#555"))
        row.append(label(c, 12, cx, cy + 107, "#111", 500))
    sheet.append("".join(row))

save("options.svg", svg(W, ROW * 5 + 20, "".join(sheet)))
print("built", len(OPTIONS), "options")
