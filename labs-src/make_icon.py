"""Draws the Vigyaan Lab app icon, adaptive icon, splash and favicon (run: python3 labs-src/make_icon.py)."""
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, math
S = 2048
def vgrad(w, h, top, bot):
    t = np.linspace(0, 1, h)[:, None, None]; a = np.array(top)[None, None, :] * (1 - t) + np.array(bot)[None, None, :] * t
    return Image.fromarray(np.repeat(a, w, axis=1).astype('uint8')).convert('RGBA')
def radial(w, h, cx, cy, r, col, peak, power=2):
    y, x = np.mgrid[0:h, 0:w]; d = np.sqrt((x - cx) ** 2 + (y - cy) ** 2) / r; a = np.clip(1 - d, 0, 1) ** power * peak
    im = np.zeros((h, w, 4), 'uint8'); im[..., 0], im[..., 1], im[..., 2] = col; im[..., 3] = (a * 255).astype('uint8'); return Image.fromarray(im)
def glowify(layer, radius, gain=1.0):
    g = layer.filter(ImageFilter.GaussianBlur(radius)); a = g.split()[3].point(lambda v: min(255, int(v * gain))); g.putalpha(a); return g
def stroke_orbit(back, front, cx, cy, rx, ry, rot, width, c1, c2):
    pts = []; N = 1600
    for i in range(N + 1):
        t = i / N * 2 * math.pi; x = rx * math.cos(t); y = ry * math.sin(t)
        xr = x * math.cos(rot) - y * math.sin(rot); yr = x * math.sin(rot) + y * math.cos(rot); pts.append((cx + xr, cy + yr, math.sin(t)))
    db, df = ImageDraw.Draw(back), ImageDraw.Draw(front); r = width / 2
    for i, (x, y, z) in enumerate(pts):
        f = abs(math.sin(i / N * math.pi)); col = tuple(int(c1[k] * (1 - f) + c2[k] * f) for k in range(3))
        d = df if z >= 0 else db; a = 255 if z >= 0 else 150
        d.ellipse([x - r, y - r, x + r, y + r], fill=col + (a,))
    return pts
def sphere(size, cx, cy, r, col):
    base = Image.new('RGBA', (size, size), (0, 0, 0, 0)); ImageDraw.Draw(base).ellipse([cx - r, cy - r, cx + r, cy + r], fill=tuple(int(v * 0.7) for v in col) + (255,))
    hi = Image.new('RGBA', (size, size), (0, 0, 0, 0)); ImageDraw.Draw(hi).ellipse([cx - r * 0.85, cy - r * 0.85, cx + r * 0.4, cy + r * 0.4], fill=tuple(min(255, v + 60) for v in col) + (255,)); hi = hi.filter(ImageFilter.GaussianBlur(r * 0.25))
    mask = Image.new('L', (size, size), 0); ImageDraw.Draw(mask).ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    hi.putalpha(ImageChops.multiply(hi.split()[3], mask)); base.alpha_composite(hi)
    sp = Image.new('RGBA', (size, size), (0, 0, 0, 0)); ImageDraw.Draw(sp).ellipse([cx - r * 0.6, cy - r * 0.66, cx - r * 0.12, cy - r * 0.3], fill=(255, 255, 255, 245)); base.alpha_composite(sp.filter(ImageFilter.GaussianBlur(r * 0.07))); return base
def emblem(size):
    s = size / 1024; P = lambda x, y: (x * s, y * s)
    back, front, mid = [Image.new('RGBA', (size, size), (0, 0, 0, 0)) for _ in range(3)]
    cx, cy = 512 * s, 520 * s; wd = 30 * s
    orbs = [(430 * s, 150 * s, 0.0, (40, 235, 215), (150, 120, 255)), (430 * s, 150 * s, math.pi / 3, (150, 120, 255), (255, 200, 60)), (430 * s, 150 * s, -math.pi / 3, (255, 200, 60), (40, 235, 215))]
    ptsets = [stroke_orbit(back, front, cx, cy, rx, ry, rot, wd, c1, c2) for rx, ry, rot, c1, c2 in orbs]
    body = [P(446, 300), P(578, 300), P(578, 500), P(740, 790), P(752, 826), P(716, 864), P(308, 864), P(272, 826), P(284, 790), P(446, 500)]
    m = Image.new('L', (size, size), 0); ImageDraw.Draw(m).polygon(body, fill=255)
    glass = vgrad(size, size, (236, 250, 255), (160, 215, 245)); glass.putalpha(m.point(lambda v: int(v * 0.92))); mid.alpha_composite(glass)
    lq = Image.new('L', (size, size), 0); ImageDraw.Draw(lq).polygon([P(300, 628), P(724, 628), P(752, 790), P(764, 826), P(724, 864), P(300, 864), P(260, 826), P(272, 790)], fill=255); lq = ImageChops.multiply(lq, m)
    liq = vgrad(size, size, (90, 255, 225), (10, 140, 190)); liq.putalpha(lq); mid.alpha_composite(liq)
    surf = Image.new('RGBA', (size, size), (0, 0, 0, 0)); ImageDraw.Draw(surf).ellipse([P(300, 604), P(724, 656)], fill=(210, 255, 248, 240)); surf.putalpha(ImageChops.multiply(surf.split()[3], m)); mid.alpha_composite(surf)
    d = ImageDraw.Draw(mid)
    for (x, y, r, a) in [(420, 740, 30, 220), (560, 772, 20, 200), (640, 702, 14, 190), (500, 690, 11, 180), (350, 700, 9, 170)]: d.ellipse([(x - r) * s, (y - r) * s, (x + r) * s, (y + r) * s], fill=(255, 255, 255, a))
    d.rounded_rectangle([P(424, 280), P(600, 322)], radius=int(20 * s), fill=(246, 253, 255, 255)); d.rounded_rectangle([P(424, 280), P(600, 296)], radius=int(8 * s), fill=(255, 255, 255, 255))
    d.line([P(476, 350), P(476, 500)], fill=(255, 255, 255, 190), width=int(16 * s))
    out = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    out.alpha_composite(glowify(back, 22 * s, 1.6)); out.alpha_composite(back)
    out.alpha_composite(glowify(mid, 34 * s, 0.7)); out.alpha_composite(mid)
    out.alpha_composite(glowify(front, 22 * s, 1.8)); out.alpha_composite(front)
    for (pts, col, k) in zip(ptsets, [(255, 205, 70), (50, 240, 220), (160, 130, 255)], [330, 930, 1330]):
        px, py, _ = pts[k]; sp = sphere(size, px, py, 46 * s, col); out.alpha_composite(glowify(sp, 30 * s, 2.0)); out.alpha_composite(sp)
    sparkle = Image.new('RGBA', (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(sparkle)
    for (x, y, r) in [(810, 205, 30), (214, 330, 20), (870, 650, 16)]:
        for ang in (0, math.pi / 2): d.line([(x * s - r * s * math.cos(ang) * 1.9, y * s - r * s * math.sin(ang) * 1.9), (x * s + r * s * math.cos(ang) * 1.9, y * s + r * s * math.sin(ang) * 1.9)], fill=(255, 255, 255, 255), width=max(3, int(6 * s)))
    out.alpha_composite(glowify(sparkle, 10 * s, 2.0)); out.alpha_composite(sparkle); return out
bg = vgrad(S, S, (58, 44, 150), (14, 18, 52))
bg.alpha_composite(radial(S, S, S * 0.5, S * 0.58, S * 0.7, (40, 220, 200), 0.75, 1.6)); bg.alpha_composite(radial(S, S, S * 0.16, S * 0.1, S * 0.55, (150, 120, 255), 0.6)); bg.alpha_composite(radial(S, S, S * 0.92, S * 0.92, S * 0.45, (255, 190, 70), 0.28))
rng = np.random.default_rng(5); dd = ImageDraw.Draw(bg)
for _ in range(46):
    x, y, r = rng.uniform(0, S), rng.uniform(0, S), rng.uniform(3, 14); dd.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, int(rng.uniform(25, 90))))
bg = bg.filter(ImageFilter.GaussianBlur(1.0))
icon = bg.copy(); icon.alpha_composite(emblem(S))
vg = radial(S, S, S / 2, S / 2, S * 0.85, (0, 0, 0), 1.0, 1.0); a = np.array(vg)[..., 3]; dark = Image.new('RGBA', (S, S), (0, 0, 14, 0)); dark.putalpha(Image.fromarray(((1 - a / 255) * 0.22 * 255).astype('uint8'))); icon.alpha_composite(dark)
icon.convert('RGB').resize((1024, 1024), Image.LANCZOS).save('assets/icon.png')
fg = Image.new('RGBA', (S, S), (0, 0, 0, 0)); fg.alpha_composite(emblem(int(S * 0.66)), (int(S * 0.17), int(S * 0.17))); fg.resize((1024, 1024), Image.LANCZOS).save('assets/adaptive-icon.png')
sp = Image.new('RGBA', (S, S), (0, 0, 0, 0)); sp.alpha_composite(emblem(int(S * 0.72)), (int(S * 0.14), int(S * 0.14))); sp.resize((1024, 1024), Image.LANCZOS).save('assets/splash.png')
Image.open('assets/icon.png').resize((96, 96), Image.LANCZOS).save('assets/favicon.png'); print('icon ok')
