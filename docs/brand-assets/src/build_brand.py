"""Build the Kafeneio Ai brand assets (direction: Attic Meander).

Usage:  python build_brand.py <fonts_dir> <out_dir>

<fonts_dir> must contain gfsdidot/GFSDidot-Regular.ttf (SIL OFL, from github.com/google/fonts).
Text is converted to outlines, so the SVGs do not depend on installed fonts.
PNG and ICO files are produced from the SVGs by rasterize.mjs.
Needs: fonttools, uharfbuzz.
"""
import json
import math
import os
import sys

from outline import text_path

FONTS, OUT = sys.argv[1], sys.argv[2]
DIDOT = os.path.join(FONTS, "gfsdidot", "GFSDidot-Regular.ttf")


# ---------------------------------------------------------------- color ----
def oklch_to_linear(L, C, h):
    a, b = C * math.cos(math.radians(h)), C * math.sin(math.radians(h))
    l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s_ = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (
        4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
        -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
        -0.0041960863 * l_ - 0.7034186147 * m_ + 1.7076147010 * s_,
    )


def in_gamut(rgb):
    return all(-1e-4 <= c <= 1 + 1e-4 for c in rgb)


def to_hex(L, C, h):
    """Return (hex, chroma used). Chroma is reduced until the color fits sRGB."""
    while not in_gamut(oklch_to_linear(L, C, h)) and C > 0:
        C = round(C - 0.002, 4)

    def enc(c):
        c = min(1, max(0, c))
        return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055

    rgb = [round(255 * enc(c)) for c in oklch_to_linear(L, C, h)]
    return "#%02X%02X%02X" % tuple(rgb), C


def luminance(hexv):
    ch = [int(hexv[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in ch]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def contrast(a, b):
    la, lb = sorted((luminance(a), luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


SCALES = {  # name: {step: (L, C, h)}
    # glaze: the black slip of Attic black-figure pottery, and dark-roast coffee
    "glaze": {950: (.16, .010, 45), 900: (.20, .012, 45), 800: (.27, .016, 45), 700: (.35, .020, 45),
              600: (.45, .022, 48), 500: (.56, .020, 50)},
    # stone: marble and limewash. Neutral with a trace of warmth, not cream.
    "stone": {950: (.17, .006, 60), 900: (.22, .007, 60), 800: (.30, .008, 60), 700: (.39, .008, 60),
              600: (.48, .008, 60), 500: (.58, .008, 60), 400: (.71, .007, 60), 300: (.84, .006, 60),
              200: (.91, .005, 60), 100: (.96, .004, 60), 50: (.985, .003, 60)},
    # terracotta: fired clay, ripe coffee cherry, Ugandan murram soil. The one accent.
    "terracotta": {800: (.42, .110, 40), 700: (.50, .130, 40), 600: (.57, .140, 42), 550: (.63, .138, 43), 500: (.69, .130, 45),
                   300: (.85, .070, 48), 100: (.955, .025, 50)},
    "leaf": {800: (.36, .080, 148), 700: (.45, .110, 148), 500: (.64, .140, 148), 100: (.95, .040, 148)},
    "crimson": {800: (.38, .140, 12), 700: (.47, .180, 12), 500: (.66, .170, 12), 100: (.95, .030, 12)},
    "ochre": {800: (.42, .080, 90), 500: (.80, .140, 92), 100: (.96, .050, 95)},
}
P = {}   # "glaze-900" -> hex
OK = {}  # "glaze-900" -> "oklch(20% 0.012 45)"
for _name, _steps in SCALES.items():
    for _step, (_L, _C, _h) in _steps.items():
        _hx, _c2 = to_hex(_L, _C, _h)
        P[f"{_name}-{_step}"] = _hx
        OK[f"{_name}-{_step}"] = f"oklch({_L * 100:g}% {_c2:g} {_h:g})"
P["white"], OK["white"] = "#FFFFFF", "oklch(100% 0 0)"

SEMANTIC = {  # token: (light, dark)
    "background": ("stone-50", "glaze-950"), "foreground": ("glaze-950", "stone-100"),
    "card": ("white", "glaze-900"), "card-foreground": ("glaze-950", "stone-100"),
    "popover": ("white", "glaze-900"), "popover-foreground": ("glaze-950", "stone-100"),
    "primary": ("terracotta-600", "terracotta-500"), "primary-foreground": ("white", "glaze-950"),
    "primary-hover": ("terracotta-700", "terracotta-300"), "primary-pressed": ("terracotta-800", "terracotta-550"),
    "secondary": ("glaze-900", "stone-200"), "secondary-foreground": ("stone-50", "glaze-950"),
    "secondary-hover": ("glaze-700", "white"),
    "muted": ("stone-100", "glaze-800"), "muted-foreground": ("stone-600", "stone-400"),
    "accent": ("terracotta-100", "glaze-800"), "accent-foreground": ("glaze-900", "stone-50"),
    "brand-text": ("terracotta-700", "terracotta-500"),
    "destructive": ("crimson-700", "crimson-500"), "destructive-foreground": ("white", "glaze-950"),
    "success": ("leaf-700", "leaf-500"), "success-subtle": ("leaf-100", "leaf-800"),
    "success-on-subtle": ("leaf-800", "leaf-100"),
    "warning": ("ochre-500", "ochre-500"), "warning-subtle": ("ochre-100", "ochre-800"),
    "warning-on-subtle": ("ochre-800", "ochre-100"),
    "danger-subtle": ("crimson-100", "crimson-800"), "danger-on-subtle": ("crimson-800", "crimson-100"),
    "border": ("stone-200", "glaze-800"), "input": ("stone-500", "stone-500"),
    "ring": ("terracotta-700", "terracotta-500"),
    "chrome": ("glaze-950", "glaze-950"), "chrome-foreground": ("stone-100", "stone-100"),
}
PAIRS = [  # (fg, bg, minimum ratio, what)
    ("foreground", "background", 7, "body text"),
    ("card-foreground", "card", 7, "card text"),
    ("muted-foreground", "background", 4.5, "muted text"),
    ("muted-foreground", "card", 4.5, "muted text on card"),
    ("primary-foreground", "primary", 4.5, "primary button label"),
    ("primary-foreground", "primary-hover", 4.5, "primary hover label"),
    ("primary-foreground", "primary-pressed", 4.5, "primary pressed label"),
    ("secondary-foreground", "secondary", 4.5, "secondary button label"),
    ("secondary-foreground", "secondary-hover", 4.5, "secondary hover label"),
    ("accent-foreground", "accent", 4.5, "hover surface text"),
    ("brand-text", "background", 4.5, "terracotta text and links"),
    ("brand-text", "card", 4.5, "terracotta text on card"),
    ("destructive-foreground", "destructive", 4.5, "destructive button label"),
    ("success-on-subtle", "success-subtle", 4.5, "good badge"),
    ("warning-on-subtle", "warning-subtle", 4.5, "caution badge"),
    ("danger-on-subtle", "danger-subtle", 4.5, "stop badge"),
    ("ring", "background", 3, "focus ring"),
    ("ring", "card", 3, "focus ring on card"),
    ("input", "card", 3, "input border"),
    ("chrome-foreground", "chrome", 7, "sidebar text"),
]


def write_tokens():
    d = os.path.join(OUT, "tokens")
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "colors.json"), "w") as f:
        json.dump({"palette": {k: {"hex": P[k], "oklch": OK[k]} for k in P},
                   "semantic": {k: {"light": v[0], "dark": v[1]} for k, v in SEMANTIC.items()}}, f, indent=2)
        f.write("\n")
    css = ["/* Kafeneio Ai color tokens. Generated by src/build_brand.py. Do not edit by hand. */", ":root {"]
    css += [f"  --{k}: {OK[k]};  /* {P[k]} */" for k in P] + ["", "  /* semantic, light */"]
    css += [f"  --color-{k}: var(--{v[0]});" for k, v in SEMANTIC.items()] + ["}", "", ".dark {"]
    css += [f"  --color-{k}: var(--{v[1]});" for k, v in SEMANTIC.items()] + ["}", ""]
    with open(os.path.join(d, "tokens.css"), "w") as f:
        f.write("\n".join(css))
    rows, bad = ["| Pair | Use | Light | Dark | Needs |", "|------|-----|-------|------|-------|"], 0
    for fg, bg, need, what in PAIRS:
        r = [contrast(P[SEMANTIC[fg][i]], P[SEMANTIC[bg][i]]) for i in (0, 1)]
        bad += sum(x < need for x in r)
        rows.append(f"| `{fg}` on `{bg}` | {what} | {r[0]:.1f} | {r[1]:.1f} | {need}:1 |")
    md = ["# Color contrast report", "", "WCAG 2 contrast ratios computed from the generated hex values.", ""]
    md += rows + ["", f"Pairs below their minimum: **{bad}**", ""]
    with open(os.path.join(d, "contrast.md"), "w") as f:
        f.write("\n".join(md))
    pal = ["| Token | OKLCH | Hex |", "|-------|-------|-----|"]
    pal += [f"| `{k}` | `{OK[k]}` | `{P[k]}` |" for k in P]
    with open(os.path.join(d, "palette.md"), "w") as f:
        f.write("\n".join(pal) + "\n")
    return bad


# ----------------------------------------------------------------- logo ----
# Symbol: a coffee bean whose crease is one unit of a Greek key (meander).
# The meander is a single unbroken line, which is what a chain of custody is.
BEAN = '<ellipse cx="32" cy="32" rx="20" ry="27" transform="rotate(28 32 32)"/>'
KEY = "M32 3V21.5H41.5V32H22.5V42.5H32V61"


def symbol_group(ink, uid="m", key_width=4.4):
    """Symbol on a 64x64 grid. The key is cut out of the bean, not painted on it."""
    return (
        f'<defs><mask id="{uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">'
        f'<rect width="64" height="64" fill="#fff"/>'
        f'<g transform="rotate(28 32 32)"><path d="{KEY}" fill="none" stroke="#000" '
        f'stroke-width="{key_width}" stroke-linejoin="miter"/></g></mask></defs>'
        f'<g mask="url(#{uid})" fill="{ink}">{BEAN}</g>'
    )


def svg(w, h, body, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.2f}" height="{h:.2f}" '
        f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    )


def write(rel, content):
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(content)


def t(text, size, x, base, fill, tracking=0.0):
    d, x2, cap, _ = text_path(DIDOT, text, size, None, tracking, x, base)
    return f'<path fill="{fill}" d="{d}"/>', x2, cap


def key_line(d, color, w):
    return (f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="square" '
            f'stroke-linejoin="miter"/>')


def ai_tile(x, base, side, bg, fg):
    """'Ai' reversed out of a square clay tile standing on the baseline."""
    size = side * 0.62
    _, w, cap = t("Ai", size, 0, 0, fg)
    g, _, _ = t("Ai", size, x + (side - w) / 2, base - (side - cap) / 2, fg)
    return f'<rect x="{x:.2f}" y="{base - side:.2f}" width="{side:.2f}" height="{side:.2f}" fill="{bg}"/>' + g


def signboard(ink, tile_bg, tile_fg, with_symbol=True, uid="m"):
    """Primary lockup, composed like a kafeneio's shop sign.

    Greek capitals above, the Latin name below, joined by a key line that starts with a
    right-angle hook and turns down at the far end to meet the Ai tile. The line repeats the
    geometry of the bean's crease.
    """
    size, pad = 54, 5
    _, _, gcap = t("Κ", 15.5, 0, 0, ink)
    _, _, cap = t("K", size, 0, 0, ink)
    rule_gap, word_gap = 11, 15
    total = gcap + rule_gap + word_gap + cap
    parts, x0 = [], pad
    if with_symbol:
        s = total * 1.10 / 64
        parts.append(f'<g transform="translate({pad - 6 * s:.2f} {pad + total / 2 - 32 * s:.2f}) scale({s:.4f})">'
                     f'{symbol_group(ink, uid)}</g>')
        x0 = pad + 52 * s + 16
    greek, _, _ = t("ΚΑΦΕΝΕΙΟ", 15.5, x0 + 1, pad + gcap, ink, 0.36)
    base = pad + total
    word, x2, _ = t("Kafeneio", size, x0, base, ink, -0.004)
    tile_x = x2 + 13
    tile = ai_tile(tile_x, base, cap, tile_bg, tile_fg)
    right = tile_x + cap
    ry = pad + gcap + rule_gap
    line = key_line(f"M{x0 + 1:.2f} {ry + 7:.2f}V{ry:.2f}H{right - 1:.2f}V{base - cap - 5:.2f}", ink, 1.9)
    return "".join(parts) + greek + line + word + tile, right + pad, total + 2 * pad


def compact(ink, tile_bg, tile_fg, uid="m"):
    """Small-size lockup: no Greek line. The key line runs under the name and hooks up to the tile."""
    size, pad = 54, 5
    _, _, cap = t("K", size, 0, 0, ink)
    under = 13
    total = cap + under
    s = total * 1.12 / 64
    sym = (f'<g transform="translate({pad - 6 * s:.2f} {pad + total / 2 - 32 * s:.2f}) scale({s:.4f})">'
           f'{symbol_group(ink, uid)}</g>')
    x0 = pad + 52 * s + 14
    base = pad + cap
    word, x2, _ = t("Kafeneio", size, x0, base, ink, -0.004)
    tile_x = x2 + 13
    tile = ai_tile(tile_x, base, cap, tile_bg, tile_fg)
    right = tile_x + cap
    ly = base + under - 1
    line = key_line(f"M{x0 + 1:.2f} {ly - 6:.2f}V{ly:.2f}H{right - 1:.2f}V{base + 5:.2f}", ink, 2.2)
    return sym + word + tile + line, right + pad, total + 2 * pad


def write_logos():
    variants = {  # ink, tile background, tile lettering
        "light": (P["glaze-900"], P["terracotta-600"], P["stone-50"]),
        "dark": (P["stone-100"], P["terracotta-500"], P["glaze-950"]),
    }
    for name, (ink, tile_bg, tile_fg) in variants.items():
        write(f"logo/symbol-{name}.svg", svg(64, 64, symbol_group(ink), "Kafeneio Ai symbol"))
        body, w, h = signboard(ink, tile_bg, tile_fg)
        write(f"logo/lockup-{name}.svg", svg(w, h, body, "Kafeneio Ai"))
        body, w, h = signboard(ink, tile_bg, tile_fg, with_symbol=False)
        write(f"logo/wordmark-{name}.svg", svg(w, h, body, "Kafeneio Ai"))
        body, w, h = compact(ink, tile_bg, tile_fg)
        write(f"logo/lockup-compact-{name}.svg", svg(w, h, body, "Kafeneio Ai"))
    write("logo/symbol-mono.svg", svg(64, 64, symbol_group("currentColor"), "Kafeneio Ai symbol"))

    def tile(radius, scale, key_width=4.4):  # clay tile, limewash bean
        return (
            f'<rect width="64" height="64" rx="{radius}" fill="{P["terracotta-600"]}"/>'
            f'<g transform="translate(32 32) scale({scale}) translate(-32 -32)">'
            f'{symbol_group(P["stone-50"], "m", key_width)}</g>'
        )

    write("favicon/favicon.svg", svg(64, 64, tile(14, 0.82), "Kafeneio Ai"))
    write("favicon/icon-square.svg", svg(64, 64, tile(0, 0.80), "Kafeneio Ai"))    # OS applies its own mask
    write("favicon/icon-maskable.svg", svg(64, 64, tile(0, 0.60), "Kafeneio Ai"))  # inside the 80% safe zone
    # 16 and 32 px: a heavier key so the crease survives the pixel grid
    write("favicon/favicon-small.svg", svg(64, 64, tile(14, 0.92, 7.0), "Kafeneio Ai"))


if __name__ == "__main__":
    failures = write_tokens()
    write_logos()
    print("palette:", len(P), "colors. contrast pairs below minimum:", failures)
