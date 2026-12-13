"""Add generated pictures: python3 scripts/word-images/add.py "word=path.png" ["word2=path2.png" ...]
Saves public/img/words/<slug>.webp at 160x160, WebP quality 70 (about 1-3 KB each).
The white background that touches the picture's edge becomes transparent, so the
picture sits straight on the card with no white box. Then run:
node scripts/word-images/build.mjs"""
import re, sys
from PIL import Image, ImageDraw, ImageFilter

SENTINEL = (255, 0, 255)

def slug(w):
    w = w.strip().lower().replace("’", "").replace("'", "")
    return re.sub(r"[^a-z0-9]+", "-", w).strip("-")

def cut_background(im):
    rgb = im.convert("RGB")
    probe = rgb.copy()
    w, h = probe.size
    # flood the near-white background in from every edge pixel
    for x in range(0, w, 4):
        for y in (0, h - 1):
            if min(probe.getpixel((x, y))) >= 232:
                ImageDraw.floodfill(probe, (x, y), SENTINEL, thresh=40)
    for y in range(0, h, 4):
        for x in (0, w - 1):
            if min(probe.getpixel((x, y))) >= 232:
                ImageDraw.floodfill(probe, (x, y), SENTINEL, thresh=40)
    mask = Image.new("L", (w, h), 255)
    mp, pp = mask.load(), probe.load()
    for y in range(h):
        for x in range(w):
            if pp[x, y] == SENTINEL:
                mp[x, y] = 0
    mask = mask.filter(ImageFilter.GaussianBlur(0.8))  # soft edge, no jaggies
    out = rgb.convert("RGBA")
    out.putalpha(mask)
    return out

for arg in sys.argv[1:]:
    word, path = arg.split("=", 1)
    im = Image.open(path)
    im = cut_background(im.resize((320, 320), Image.LANCZOS) if im.size[0] < 320 else im)
    im = im.resize((160, 160), Image.LANCZOS)
    out = f"public/img/words/{slug(word)}.webp"
    im.save(out, "WEBP", quality=70, alpha_quality=60, method=6)
    print(out)
