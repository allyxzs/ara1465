#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real treaty-scroll desk UI: dark ink-brown background,
parchment accent #d6c48f, disclaimer banner, big-number stats, the
1967-2020 seal timeline (dashed hollow seal for the non-binding
Artemis Accords) and scenario findings. Deterministic: fixed values,
no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (16, 12, 6)
PANEL = (38, 29, 16)
PANEL2 = (56, 43, 22)
LINE = (74, 63, 40)
ACCENT = (214, 196, 143)  # #d6c48f
ACCENT2 = (166, 141, 84)
TEXT = (243, 234, 210)
MUTED = (179, 165, 130)
INK = (36, 28, 14)

TREATIES = [
    (1967, "Outer Space", True),
    (1968, "Rescue", True),
    (1972, "Liability", True),
    (1975, "Registration", True),
    (1979, "Moon", True),
    (2020, "Artemis Accords", False),
]
FINDINGS = [
    ("CORE", "1967 Outer Space Treaty · Art. VI-VII", "launch"),
    ("CORE", "1967 Outer Space Treaty · Art. IX", "debris"),
    ("CORE", "1975 Registration Convention · Art. II-IV", "launch"),
    ("RELATED", "2020 Artemis Accords · §10", "asteroidMining"),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def seal(d, cx, cy, r, binding, glow=False):
    if glow:
        d.ellipse([cx - r - 12, cy - r - 12, cx + r + 12, cy + r + 12],
                  fill=(214, 196, 143, 60))
    if binding:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=ACCENT, outline=ACCENT2, width=3)
        d.ellipse([cx - r * 0.58, cy - r * 0.58, cx + r * 0.58, cy + r * 0.58],
                  outline=INK, width=2)
        d.text((cx, cy), "§", font=font(int(r * 1.05), True), fill=INK, anchor="mm")
    else:
        for a0 in range(0, 360, 24):
            d.arc([cx - r, cy - r, cx + r, cy + r], a0, a0 + 13, fill=ACCENT, width=3)
        d.text((cx, cy), "§", font=font(int(r * 1.05), True), fill=ACCENT, anchor="mm")


def draw_frame(w=1280, h=800, highlight=-1, findings_shown=4):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -280, w + 180, 300], fill=(214, 196, 143, 42))
    d.ellipse([-280, 320, 340, 800], fill=(166, 141, 84, 34))
    # header seal mark + title
    seal(d, 82, 72, 34, True)
    d.text((136, 40), "ARA 1465 · Space Law Notebook", font=font(39, True), fill=TEXT)
    d.text((138, 90), "The five UN space treaties and the Artemis Accords, unrolled on one desk",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 252
    rounded(d, [x, 44, x + 204, 90], 23, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 6 + i * 65
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 84], 17, fill=ACCENT)
            d.text((bx + 29, 67), lab, font=font(17, True), fill=INK, anchor="mm")
        else:
            d.text((bx + 29, 67), lab, font=font(17, True), fill=MUTED, anchor="mm")
    # disclaimer banner (visible, not fine print)
    rounded(d, [48, 128, w - 48, 196], 18, fill=(214, 196, 143, 38), outline=ACCENT, width=2)
    d.text((72, 140), "EDUCATIONAL — NOT LEGAL ADVICE", font=font(17, True), fill=ACCENT)
    d.text((72, 164), "Does not replace a lawyer, a court or an official body. Read the official texts.",
           font=font(17), fill=TEXT)
    # stats
    stats = [("6", "Instruments on the desk"), ("5", "Binding treaties"),
             ("1", "Non-binding accords"), ("1967-2020", "Scroll span")]
    sw = (w - 96 - 3 * 16) / 4
    for i, (v, k) in enumerate(stats):
        x0 = 48 + i * (sw + 16)
        rounded(d, [x0, 216, x0 + sw, 312], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x0 + 20, 232), v, font=font(40, True), fill=ACCENT)
        d.text((x0 + 20, 282), k, font=font(15), fill=MUTED)
    # treaty scroll timeline
    rounded(d, [48, 336, w - 48, 576], 24, fill=(28, 21, 11), outline=LINE, width=2)
    d.text((72, 354), "The treaty scroll", font=font(21, True), fill=TEXT)
    axis_y = 470
    d.line([92, axis_y, w - 92, axis_y], fill=ACCENT, width=3)
    for i, (year, name, binding) in enumerate(TREATIES):
        cx = 140 + i * (w - 280) / (len(TREATIES) - 1)
        up = i % 2 == 0
        seal(d, cx, axis_y, 27, binding, glow=(i == highlight))
        ly = axis_y - 72 if up else axis_y + 44
        d.text((cx, ly), str(year), font=font(21, True), fill=ACCENT, anchor="mm")
        d.text((cx, ly + 26), name, font=font(15, True), fill=TEXT, anchor="mm")
        d.text((cx, ly + 46), "binding treaty" if binding else "non-binding",
               font=font(12), fill=MUTED, anchor="mm")
    # scenario findings
    d.text((48, 592), "Scenario checker — read these articles", font=font(21, True), fill=TEXT)
    for i, (rel, head, flag) in enumerate(FINDINGS[:findings_shown]):
        y0 = 628 + i * 40
        if y0 + 34 > h - 14:
            break
        rounded(d, [48, y0, w - 48, y0 + 34], 12, fill=PANEL, outline=LINE, width=1)
        d.rectangle([48, y0, 54, y0 + 34], fill=ACCENT if rel == "CORE" else ACCENT2)
        d.text((70, y0 + 17), rel, font=font(13, True),
               fill=ACCENT if rel == "CORE" else MUTED, anchor="lm")
        d.text((176, y0 + 17), head, font=font(16, True), fill=TEXT, anchor="lm")
        d.text((w - 72, y0 + 17), flag, font=font(14), fill=MUTED, anchor="rm")
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(highlight=0, findings_shown=4).save(ASSETS / "print.png")
    frames = []
    for i in range(len(TREATIES)):
        frames.append(draw_frame(highlight=i, findings_shown=min(4, i + 1)))
    frames.append(draw_frame(highlight=5, findings_shown=4))
    frames.append(draw_frame(highlight=-1, findings_shown=4))
    small = [f.resize((960, 600)) for f in frames]
    small[0].save(ASSETS / "demo.gif", save_all=True, append_images=small[1:],
                  duration=650, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
