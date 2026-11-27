"""Build the Ganga Tiram logo lockup as self-contained SVG.

Writes public/brand/ganga-tiram-logo.svg (ink wordmark, for light grounds) and
ganga-tiram-logo-white.svg (for dark grounds, used by the OG image). The
wordmark is outlined from Lora Bold so the files render anywhere without the
font. Proportions follow the official logo and match <BricxLogo>: in mark units
(tile = 100) the wordmark is 50 tall with a 46 line step, 22 from the tile.

    python scripts/make-logo-lockup.py
"""

from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "public/fonts/lora/Lora-Bold.woff"
MARK = ROOT / "public/brand/ganga-tiram-mark.svg"
OUT = ROOT / "public/brand"

SIZE = 50  # font size, mark units
STEP = 46  # line step
GAP = 22  # tile to wordmark
LINES = ("Ganga", "Tiram")


def pair_kerning(font):
    """(left, right) -> x advance adjustment, from GPOS 'kern' PairPos lookups."""
    gpos = font["GPOS"].table
    lookups = {
        i
        for fr in gpos.FeatureList.FeatureRecord
        if fr.FeatureTag == "kern"
        for i in fr.Feature.LookupListIndex
    }
    kern = {}
    for i in sorted(lookups):
        lookup = gpos.LookupList.Lookup[i]
        for st in lookup.SubTable:
            kind = lookup.LookupType
            if kind == 9:
                kind, st = st.ExtensionLookupType, st.ExtSubTable
            if kind != 2:
                continue
            firsts = st.Coverage.glyphs
            if st.Format == 1:
                for left, ps in zip(firsts, st.PairSet):
                    for rec in ps.PairValueRecord:
                        v = getattr(rec.Value1, "XAdvance", 0) or 0
                        kern.setdefault((left, rec.SecondGlyph), v)
            else:
                c1, c2 = st.ClassDef1.classDefs, st.ClassDef2.classDefs
                for left in firsts:
                    row = st.Class1Record[c1.get(left, 0)]
                    for right in font.getGlyphOrder():
                        rec = row.Class2Record[c2.get(right, 0)]
                        v = getattr(rec.Value1, "XAdvance", 0) or 0
                        if v:
                            kern.setdefault((left, right), v)
    return kern


def outline(font, kern, text, x0, baseline, scale):
    """SVG path data for `text`, starting at x0 on `baseline`, plus its width."""
    cmap, glyphs = font.getBestCmap(), font.getGlyphSet()
    names = [cmap[ord(ch)] for ch in text]
    pen = SVGPathPen(glyphs, ntos=lambda n: f"{n:.2f}".rstrip("0").rstrip("."))
    x = 0
    for i, name in enumerate(names):
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x0 + x * scale, baseline)))
        x += glyphs[name].width
        if i + 1 < len(names):
            x += kern.get((name, names[i + 1]), 0)
    return pen.getCommands(), x * scale


def main():
    font = TTFont(FONT)
    kern = pair_kerning(font)
    upm = font["head"].unitsPerEm
    scale = SIZE / upm
    asc, desc = font["hhea"].ascent, -font["hhea"].descent

    # CSS line boxes: STEP tall, block centred on the tile, glyphs sit at
    # half-leading + ascent.
    top = 50 - STEP * len(LINES) / 2
    half_leading = (STEP - (asc + desc) * scale) / 2
    x0 = 100 + GAP
    paths, width = [], 0
    for i, line in enumerate(LINES):
        baseline = top + i * STEP + half_leading + asc * scale
        d, w = outline(font, kern, line, x0, baseline, scale)
        paths.append(d)
        width = max(width, w)

    mark = MARK.read_text(encoding="utf-8")
    body = mark[mark.index(">") + 1 : mark.rindex("</svg>")].strip("\n")
    vw = round(x0 + width + 1, 1)
    for name, ink in (("ganga-tiram-logo.svg", "#121212"), ("ganga-tiram-logo-white.svg", "#fff")):
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vw} 100">\n'
            f"{body}\n"
            f'  <path fill="{ink}" d="{" ".join(paths)}"/>\n'
            "</svg>\n"
        )
        (OUT / name).write_text(svg, encoding="utf-8")
        print(f"wrote public/brand/{name} ({vw} x 100)")


if __name__ == "__main__":
    main()
