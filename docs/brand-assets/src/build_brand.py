"""Build Kafeneio Ai brand assets: color tokens, logo SVGs, favicon SVGs.

Usage:  python build_brand.py <fonts_dir> <out_dir>

<fonts_dir> must contain besley/Besley[wght].ttf (SIL OFL, from github.com/google/fonts).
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
BESLEY = os.path.join(FONTS, "besley", "Besley[wght].ttf")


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
    "earth": {950: (.17, .020, 50), 900: (.22, .030, 50), 800: (.29, .040, 50), 700: (.37, .050, 50),
              600: (.46, .055, 52), 500: (.56, .050, 55), 300: (.80, .030, 60), 200: (.89, .018, 62),
              100: (.95, .010, 65)},
    "slate": {950: (.17, .015, 255), 900: (.22, .020, 255), 800: (.30, .025, 255), 700: (.39, .025, 255),
              600: (.48, .025, 255), 500: (.58, .022, 255), 400: (.71, .018, 255), 300: (.84, .012, 255),
              200: (.91, .008, 255), 100: (.96, .005, 255), 50: (.985, .003, 255)},
    "amber": {800: (.47, .110, 55), 700: (.56, .130, 58), 650: (.63, .145, 60), 600: (.68, .150, 62), 500: (.76, .150, 68),
              300: (.87, .090, 75), 100: (.96, .035, 78)},
    "leaf": {800: (.36, .080, 148), 700: (.45, .110, 148), 500: (.62, .140, 148), 100: (.95, .040, 148)},
    "cherry": {800: (.40, .130, 25), 700: (.50, .170, 25), 500: (.64, .180, 25), 100: (.95, .030, 25)},
    "ochre": {800: (.42, .080, 85), 500: (.80, .140, 90), 100: (.96, .050, 95)},
}
P = {}   # "earth-900" -> hex
OK = {}  # "earth-900" -> "oklch(22% 0.03 50)"
for _name, _steps in SCALES.items():
    for _step, (_L, _C, _h) in _steps.items():
        _hx, _c2 = to_hex(_L, _C, _h)
        P[f"{_name}-{_step}"] = _hx
        OK[f"{_name}-{_step}"] = f"oklch({_L * 100:g}% {_c2:g} {_h:g})"
P["white"], OK["white"] = "#FFFFFF", "oklch(100% 0 0)"

SEMANTIC = {  # token: (light, dark)
    "background": ("slate-50", "slate-950"), "foreground": ("slate-950", "slate-100"),
    "card": ("white", "slate-900"), "card-foreground": ("slate-950", "slate-100"),
    "popover": ("white", "slate-900"), "popover-foreground": ("slate-950", "slate-100"),
    "primary": ("amber-600", "amber-500"), "primary-foreground": ("earth-950", "earth-950"),
    "primary-hover": ("amber-500", "amber-300"), "primary-pressed": ("amber-650", "amber-600"),
    "secondary": ("earth-800", "earth-700"), "secondary-foreground": ("slate-50", "slate-50"),
    "secondary-hover": ("earth-700", "earth-600"),
    "muted": ("slate-100", "slate-800"), "muted-foreground": ("slate-600", "slate-400"),
    "accent": ("amber-100", "earth-800"), "accent-foreground": ("earth-900", "slate-50"),
    "brand-text": ("amber-800", "amber-500"),
    "destructive": ("cherry-700", "cherry-500"), "destructive-foreground": ("white", "earth-950"),
    "success": ("leaf-700", "leaf-500"), "success-subtle": ("leaf-100", "leaf-800"),
    "success-on-subtle": ("leaf-800", "leaf-100"),
    "warning": ("ochre-500", "ochre-500"), "warning-subtle": ("ochre-100", "ochre-800"),
    "warning-on-subtle": ("ochre-800", "ochre-100"),
    "danger-subtle": ("cherry-100", "cherry-800"), "danger-on-subtle": ("cherry-800", "cherry-100"),
    "border": ("slate-200", "slate-800"), "input": ("slate-500", "slate-500"),
    "ring": ("amber-700", "amber-500"),
    "chrome": ("earth-950", "earth-950"), "chrome-foreground": ("slate-100", "slate-100"),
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
    ("brand-text", "background", 4.5, "amber text and links"),
    ("brand-text", "card", 4.5, "amber text on card"),
    ("destructive-foreground", "destructive", 4.5, "destructive button label"),
    ("success-on-subtle", "success-subtle", 4.5, "compliant badge"),
    ("warning-on-subtle", "warning-subtle", 4.5, "flagged badge"),
    ("danger-on-subtle", "danger-subtle", 4.5, "non-compliant badge"),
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
# Symbol: a coffee bean whose crease is a trace line carrying one node.
# A point on a line: a mapped plot on a chain of custody.
BEAN = '<ellipse cx="32" cy="32" rx="19.5" ry="27" transform="rotate(28 32 32)"/>'
CREASE = "M33.5 4.5C40 17 24.5 23.5 32 32C39.5 40.5 24 47 30.5 59.5"
NODE_R, GAP_R = 5.2, 9.4


def symbol_group(bean, node, uid="m"):
    """Symbol markup on a 64x64 grid. Crease and node gap are cut out, not painted."""
    return (
        f'<defs><mask id="{uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">'
        f'<rect width="64" height="64" fill="#fff"/>'
        f'<g transform="rotate(28 32 32)"><path d="{CREASE}" fill="none" stroke="#000" '
        f'stroke-width="4.2" stroke-linecap="round"/></g>'
        f'<circle cx="32" cy="32" r="{GAP_R}" fill="#000"/></mask></defs>'
        f'<g mask="url(#{uid})" fill="{bean}">{BEAN}</g>'
        f'<circle cx="32" cy="32" r="{NODE_R}" fill="{node}"/>'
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


def wordmark(ink, ai, size=48, x0=0.0, baseline=0.0):
    """'Kafeneio' in Besley SemiBold, 'Ai' in Besley Bold. Returns (markup, right edge, cap height)."""
    d1, x1, cap, _ = text_path(BESLEY, "Kafeneio", size, 600, -0.012, x0, baseline)
    d2, x2, _, _ = text_path(BESLEY, "Ai", size, 700, -0.012, x1 + size * 0.24, baseline)
    return f'<path fill="{ink}" d="{d1}"/><path fill="{ai}" d="{d2}"/>', x2, cap


def write_logos():
    variants = {  # ink, "Ai", node
        "light": (P["earth-900"], P["amber-800"], P["amber-600"]),
        "dark": (P["slate-50"], P["amber-500"], P["amber-500"]),
    }
    size = 48
    for name, (ink, ai, node) in variants.items():
        write(f"logo/symbol-{name}.svg", svg(64, 64, symbol_group(ink, node), "Kafeneio Ai symbol"))

        _, w, cap = wordmark(ink, ai, size)
        pad = 2
        body, w, cap = wordmark(ink, ai, size, pad, cap + pad)
        write(f"logo/wordmark-{name}.svg", svg(w + pad, cap + 2 * pad + 1, body, "Kafeneio Ai"))

        # horizontal lockup: symbol height = 1.6 x cap height, gap = 0.5 x cap height
        sym, gap = cap * 1.6, cap * 0.5
        text, w2, _ = wordmark(ink, ai, size, sym + gap, (sym + cap) / 2)
        g = f'<g transform="scale({sym / 64:.5f})">{symbol_group(ink, node)}</g>'
        write(f"logo/lockup-{name}.svg", svg(w2 + 1, sym, g + text, "Kafeneio Ai"))

        # stacked lockup
        _, tw, _ = wordmark(ink, ai, size)
        s2, gapv = cap * 2.4, cap * 0.6
        width = max(tw, s2)
        text, _, _ = wordmark(ink, ai, size, (width - tw) / 2, s2 + gapv + cap)
        g = f'<g transform="translate({(width - s2) / 2:.3f} 0) scale({s2 / 64:.5f})">{symbol_group(ink, node)}</g>'
        write(f"logo/lockup-stacked-{name}.svg", svg(width, s2 + gapv + cap + 2, g + text, "Kafeneio Ai"))

    write("logo/symbol-mono.svg",
          svg(64, 64, symbol_group("currentColor", "currentColor"), "Kafeneio Ai symbol"))

    def tile(radius, scale):  # dark roast tile, light bean, amber node
        return (
            f'<rect width="64" height="64" rx="{radius}" fill="{P["earth-950"]}"/>'
            f'<g transform="translate(32 32) scale({scale}) translate(-32 -32)">'
            f'{symbol_group(P["slate-50"], P["amber-500"])}</g>'
        )

    write("favicon/favicon.svg", svg(64, 64, tile(14, 0.80), "Kafeneio Ai"))
    write("favicon/icon-square.svg", svg(64, 64, tile(0, 0.80), "Kafeneio Ai"))    # OS applies its own mask
    write("favicon/icon-maskable.svg", svg(64, 64, tile(0, 0.60), "Kafeneio Ai"))  # inside the 80% safe zone

    # 16 and 32 px: heavier crease and a larger node so the mark survives the pixel grid
    small = (
        f'<rect width="64" height="64" rx="14" fill="{P["earth-950"]}"/>'
        f'<defs><mask id="s" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">'
        f'<rect width="64" height="64" fill="#fff"/>'
        f'<g transform="rotate(28 32 32)"><path d="{CREASE}" fill="none" stroke="#000" stroke-width="7"/></g>'
        f'<circle cx="32" cy="32" r="12" fill="#000"/></mask></defs>'
        f'<g mask="url(#s)" fill="{P["slate-50"]}">'
        f'<ellipse cx="32" cy="32" rx="20.5" ry="28" transform="rotate(28 32 32)"/></g>'
        f'<circle cx="32" cy="32" r="7" fill="{P["amber-500"]}"/>'
    )
    write("favicon/favicon-small.svg", svg(64, 64, small, "Kafeneio Ai"))


if __name__ == "__main__":
    failures = write_tokens()
    write_logos()
    print("palette:", len(P), "colors. contrast pairs below minimum:", failures)
