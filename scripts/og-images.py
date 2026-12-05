"""Social preview images (1200x630) per language: assets/og-{de,fr,en}.png.

Run after changing the hero texts: `python3 scripts/og-images.py` (needs Pillow; uses Cambria/Calibri
from Microsoft Office when installed, Georgia otherwise). Texts are read from the built Markdown pages.
"""
import os
import re
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAVY, INDIGO, LAVENDER, MUTED = (15, 18, 53), (79, 70, 229), (165, 160, 255), (201, 203, 234)
OFFICE = "/Applications/Microsoft PowerPoint.app/Contents/Resources/DFonts"
SUPPLEMENTAL = "/System/Library/Fonts/Supplemental"


def font(names, size):
    for name in names:
        for folder in (OFFICE, SUPPLEMENTAL):
            path = os.path.join(folder, name)
            if os.path.exists(path):
                return ImageFont.truetype(path, size)
    sys.exit(f"No font found among {names}")


def wrap(draw, text, fnt, width):
    lines, line = [], ""
    for word in text.split():
        candidate = f"{line} {word}".strip()
        if draw.textlength(candidate, font=fnt) <= width:
            line = candidate
        else:
            lines.append(line)
            line = word
    return lines + [line]


def render(lang, md_path, out_path):
    md = open(md_path, encoding="utf-8").read()
    title = re.search(r"^# (.+)$", md, re.M).group(1)
    stats = re.findall(r"^- \*\*(\d+\+?)\*\* (.+)$", md, re.M)
    origin = re.search(r"^(Swiss made.*)$", md, re.M).group(1)

    img = Image.new("RGB", (1200, 630), NAVY)
    draw = ImageDraw.Draw(img)
    draw.rectangle([0, 0, 1200, 8], fill=INDIGO)

    logo = Image.open(os.path.join(ROOT, "assets/logo-512.png")).convert("RGBA").resize((72, 72), Image.LANCZOS)
    img.paste(logo, (72, 64), logo)
    draw.text((164, 76), "VeraGrid", font=font(["Calibrib.ttf", "Georgia Bold.ttf"], 44), fill="white")
    small = font(["Calibri.ttf", "Georgia.ttf"], 26)
    draw.text((1128, 72), "www.veragrid.ch", font=small, fill=MUTED, anchor="ra")
    draw.text((1128, 106), origin, font=small, fill=LAVENDER, anchor="ra")
    # Swiss flag left of the origin line: white cross on red, arms one sixth longer than wide.
    fx = 1128 - int(draw.textlength(origin, font=small)) - 40
    draw.rounded_rectangle([fx, 106, fx + 28, 134], radius=5, fill=(218, 41, 28))
    u = 28 / 32
    draw.rectangle([fx + 13 * u, 106 + 6 * u, fx + 19 * u, 106 + 26 * u], fill="white")
    draw.rectangle([fx + 6 * u, 106 + 13 * u, fx + 26 * u, 106 + 19 * u], fill="white")

    size = 62
    while True:
        heading = font(["Cambriab.ttf", "Georgia Bold.ttf"], size)
        lines = wrap(draw, title, heading, 1056)
        if len(lines) <= 3 or size <= 44:
            break
        size -= 4
    y = 190
    for line in lines:
        draw.text((72, y), line, font=heading, fill="white")
        y += int(size * 1.18)

    draw.rectangle([72, 470, 168, 474], fill=LAVENDER)
    number, label = font(["Cambriab.ttf", "Georgia Bold.ttf"], 46), font(["Calibri.ttf", "Georgia.ttf"], 22)
    x = 72
    for n, text in stats[:4]:
        draw.text((x, 500), n, font=number, fill=LAVENDER)
        indent = max(44, int(draw.textlength(n, font=number)) + 14)  # wider numbers such as "30+" push the label right
        for i, part in enumerate(wrap(draw, text, label, 254 - indent)[:3]):
            draw.text((x + indent, 506 + i * 26), part, font=label, fill=MUTED)
        x += 270
    img.save(out_path, optimize=True)
    print(f"wrote {os.path.relpath(out_path, ROOT)}")


for lang, path in (("de", "index.md"), ("fr", "fr/index.md"), ("en", "en/index.md")):
    render(lang, os.path.join(ROOT, path), os.path.join(ROOT, f"assets/og-{lang}.png"))
