"""Shape text with HarfBuzz and return SVG path data (font units scaled to px)."""
import functools
import io
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import uharfbuzz as hb

@functools.lru_cache(maxsize=None)
def instance(path, wght=None):
    f = TTFont(path)
    if wght is not None and "fvar" in f:
        loc = {a.axisTag: a.defaultValue for a in f["fvar"].axes}
        loc["wght"] = wght
        f = instancer.instantiateVariableFont(f, loc)
    buf = io.BytesIO(); f.save(buf); data = buf.getvalue()
    return TTFont(io.BytesIO(data)), data

def text_path(path, text, size, wght=None, tracking=0.0, x0=0.0, baseline=0.0):
    font, data = instance(path, wght)
    upm = font["head"].unitsPerEm; s = size / upm
    face = hb.Face(data); hfont = hb.Font(face)
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(hfont, buf, {"kern": True, "liga": True})
    gs = font.getGlyphSet(); order = font.getGlyphOrder()
    x = x0; parts = []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        pen = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        tp = TransformPen(pen, (s, 0, 0, -s, x + pos.x_offset * s, baseline - pos.y_offset * s))
        gs[order[info.codepoint]].draw(tp)
        d = pen.getCommands()
        if d: parts.append(d)
        x += pos.x_advance * s + tracking * size
    x -= tracking * size
    os2 = font["OS/2"]
    cap = getattr(os2, "sCapHeight", 0) * s; xh = getattr(os2, "sxHeight", 0) * s
    return " ".join(parts), x, cap, xh
