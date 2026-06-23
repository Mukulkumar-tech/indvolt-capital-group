from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

NAVY = (11, 31, 58)
NAVY_DARK = (6, 17, 31)
GOLD = (212, 175, 55)
IVORY = (247, 248, 250)
CHARCOAL = (26, 26, 26)


def font(size: int, bold: bool = False, serif: bool = False) -> ImageFont.FreeTypeFont:
    candidates = (
        ["C:/Windows/Fonts/georgiab.ttf", "C:/Windows/Fonts/georgia.ttf"]
        if serif
        else ["C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf"]
    )
    for candidate in candidates:
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue
    return ImageFont.load_default()


def lerp(a: int, b: int, t: float) -> int:
    return round(a + (b - a) * t)


def gradient(size: tuple[int, int], stops: list[tuple[float, tuple[int, int, int]]]) -> Image.Image:
    width, height = size
    img = Image.new("RGB", size)
    px = img.load()
    for y in range(height):
        t = y / max(height - 1, 1)
        left, right = stops[0], stops[-1]
        for idx in range(len(stops) - 1):
            if stops[idx][0] <= t <= stops[idx + 1][0]:
                left, right = stops[idx], stops[idx + 1]
                break
        local = (t - left[0]) / max(right[0] - left[0], 0.001)
        color = tuple(lerp(left[1][i], right[1][i], local) for i in range(3))
        for x in range(width):
            px[x, y] = color
    return img


def radial_glow(img: Image.Image, center: tuple[int, int], radius: int, color: tuple[int, int, int], strength: float) -> None:
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for step in range(80, 0, -1):
        r = radius * step / 80
        alpha = int(255 * strength * (step / 80) ** 2)
        draw.ellipse((center[0] - r, center[1] - r, center[0] + r, center[1] + r), fill=(*color, alpha))
    img.alpha_composite(layer)


def add_noise(img: Image.Image, amount: int = 16) -> Image.Image:
    random.seed(42)
    noise = Image.effect_noise(img.size, amount).convert("L")
    overlay = Image.new("RGBA", img.size, (255, 255, 255, 0))
    overlay.putalpha(noise.point(lambda p: int(p * 0.08)))
    base = img.convert("RGBA")
    base.alpha_composite(overlay)
    return base


def rounded_rect(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], radius: int, fill, outline=None, width=1) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def save_jpg(img: Image.Image, name: str, quality: int = 91) -> None:
    img.convert("RGB").save(OUT / name, quality=quality, optimize=True, progressive=True)


def hero() -> None:
    w, h = 2400, 1600
    img = gradient((w, h), [(0, (4, 12, 24)), (0.44, NAVY), (1, (22, 14, 8))]).convert("RGBA")
    radial_glow(img, (1780, 260), 720, GOLD, 0.55)
    radial_glow(img, (460, 450), 560, (68, 112, 160), 0.18)
    draw = ImageDraw.Draw(img, "RGBA")
    draw.polygon([(0, 960), (280, 820), (550, 950), (840, 780), (1150, 660), (1450, 790), (1750, 650), (2020, 610), (2400, 520), (2400, h), (0, h)], fill=(4, 12, 22, 190))
    buildings = [
        (110, 640, 230, 760), (360, 520, 170, 880), (555, 610, 250, 790),
        (850, 430, 210, 990), (1120, 530, 165, 865), (1330, 350, 260, 1040),
        (1650, 610, 190, 790), (1860, 470, 245, 930), (2160, 690, 160, 670),
    ]
    for i, (x, y, bw, bh) in enumerate(buildings):
        shade = (18 + i * 2, 44 + i * 3, 78 + i * 4, 210)
        rounded_rect(draw, (x, y, x + bw, y + bh), 10, shade, (255, 255, 255, 28))
        for yy in range(y + 45, y + bh - 50, 58):
            for xx in range(x + 28, x + bw - 26, 44):
                on = (xx + yy + i) % 5 != 0
                fill = (*GOLD, 110) if on else (238, 247, 255, 36)
                rounded_rect(draw, (xx, yy, xx + 18, yy + 28), 3, fill)
    draw.polygon([(0, 1230), (450, 1120), (880, 1270), (1230, 1140), (1580, 1010), (1900, 1130), (2400, 980), (2400, h), (0, h)], fill=(3, 10, 18, 232))
    draw.line([(0, 1245), (2400, 1030)], fill=(*GOLD, 116), width=5)
    draw.line([(0, 1295), (2400, 1100)], fill=(255, 255, 255, 42), width=3)
    save_jpg(add_noise(img), "hero-skyline.jpg", 92)


def about() -> None:
    w, h = 1400, 1200
    img = Image.new("RGBA", (w, h), IVORY + (255,))
    radial_glow(img, (1030, 250), 520, GOLD, 0.36)
    radial_glow(img, (260, 900), 460, (98, 132, 172), 0.16)
    draw = ImageDraw.Draw(img, "RGBA")
    draw.polygon([(0, 930), (210, 820), (420, 950), (720, 820), (1010, 692), (1180, 760), (1400, 650), (1400, 1200), (0, 1200)], fill=(*NAVY, 36))
    shadow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow, "RGBA")
    sdraw.polygon([(420, 1050), (525, 120), (940, 215), (985, 1120)], fill=(0, 0, 0, 70))
    shadow = shadow.filter(ImageFilter.GaussianBlur(30))
    img.alpha_composite(shadow)
    draw.polygon([(420, 1050), (525, 120), (940, 215), (985, 1120)], fill=(*NAVY, 238))
    draw.polygon([(525, 120), (940, 215), (910, 1120), (500, 1030)], fill=(205, 226, 245, 80))
    draw.polygon([(405, 1050), (525, 120), (500, 1030)], fill=(5, 15, 27, 238))
    draw.polygon([(940, 215), (1035, 450), (985, 1120), (910, 1120)], fill=(22, 54, 94, 220))
    for row in range(12):
        for col in range(8):
            x, y = 515 + col * 54 + row * 2, 190 + row * 68
            alpha = 68 if (row + col) % 4 == 0 else 30
            rounded_rect(draw, (x, y, x + 30, y + 42), 3, (238, 246, 255, alpha))
    draw.line([(565, 170), (915, 245)], fill=(*GOLD, 140), width=5)
    draw.line([(490, 1032), (920, 1120)], fill=(*GOLD, 90), width=5)
    save_jpg(add_noise(img), "about-tower.jpg", 91)


def property_image(name: str, idx: int) -> None:
    w, h = 1200, 900
    palettes = [
        (NAVY, (21, 56, 95), GOLD, IVORY),
        ((7, 18, 33), (37, 54, 73), GOLD, (233, 238, 244)),
        ((15, 33, 28), (49, 73, 62), GOLD, (245, 241, 232)),
        (CHARCOAL, (52, 64, 74), GOLD, (247, 248, 250)),
        ((17, 24, 39), (48, 66, 87), GOLD, (232, 220, 194)),
        ((10, 30, 51), (61, 85, 112), GOLD, (244, 247, 251)),
    ]
    a, b, g, light = palettes[idx % len(palettes)]
    img = gradient((w, h), [(0, a), (0.68, b), (1, (143, 109, 30))]).convert("RGBA")
    radial_glow(img, (970, 135), 380, g, 0.36)
    draw = ImageDraw.Draw(img, "RGBA")
    draw.polygon([(0, 650), (240, 560), (420, 700), (660, 560), (860, 445), (1010, 500), (1200, 430), (1200, 900), (0, 900)], fill=(6, 17, 31, 92))
    villas = idx in (2, 3)
    shadow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow, "RGBA")
    if villas:
        sdraw.polygon([(245, 575), (500, 370), (735, 575)], fill=(0, 0, 0, 80))
        sdraw.rectangle((295, 575, 860, 745), fill=(0, 0, 0, 80))
    else:
        sdraw.polygon([(250, 760), (325, 145), (880, 220), (935, 760)], fill=(0, 0, 0, 86))
    img.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(24)))
    if villas:
        draw.polygon([(245, 575), (500, 370), (735, 575)], fill=(*light, 230))
        rounded_rect(draw, (295, 575, 860, 745), 12, (255, 255, 255, 62), (255, 255, 255, 34))
        rounded_rect(draw, (360, 610, 480, 705), 7, (*NAVY, 184))
        rounded_rect(draw, (540, 604, 745, 708), 9, (220, 236, 255, 76))
        draw.line([(220, 575), (500, 340), (900, 575)], fill=(*g, 188), width=14)
        draw.polygon([(760, 575), (920, 460), (1080, 575), (1080, 745), (760, 745)], fill=(*light, 192))
        rounded_rect(draw, (835, 610, 927, 698), 8, (220, 236, 255, 72))
    else:
        rounded_rect(draw, (295, 180, 860, 755), 22, (255, 255, 255, 34), (255, 255, 255, 50))
        draw.polygon([(250, 760), (325, 145), (880, 220), (935, 760)], fill=(247, 248, 250, 46))
        draw.polygon([(325, 145), (880, 220), (845, 760), (285, 760)], fill=(219, 233, 248, 42))
        for row in range(5 + idx % 3):
            for col in range(6):
                alpha = 86 if (row + col + idx) % 3 == 0 else 42
                rounded_rect(draw, (375 + col * 70, 235 + row * 60, 417 + col * 70, 269 + row * 60), 3, (238, 247, 255, alpha))
        draw.line([(310, 196), (878, 268)], fill=(*g, 150), width=5)
        rounded_rect(draw, (455, 650, 690, 755), 8, (5, 12, 21, 138))
    rounded_rect(draw, (66, 66, 426, 148), 41, (7, 18, 33, 132))
    draw.text((96, 104), name, fill=(255, 255, 255, 242), font=font(30, bold=True), anchor="lm")
    save_jpg(add_noise(img), f"property-{idx + 1}.jpg", 90)


def portrait(name: str, idx: int) -> None:
    w = h = 640
    palettes = [
        (NAVY, GOLD), (CHARCOAL, GOLD), ((16, 41, 75), (184, 141, 32)),
        ((7, 18, 33), (199, 163, 58)), ((21, 46, 81), GOLD), ((38, 56, 77), (216, 195, 121)),
    ]
    base, accent = palettes[idx % len(palettes)]
    img = gradient((w, h), [(0, accent), (0.36, base), (1, (5, 11, 18))]).convert("RGBA")
    radial_glow(img, (500, 118), 210, accent, 0.32)
    draw = ImageDraw.Draw(img, "RGBA")
    shadow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow, "RGBA")
    sdraw.ellipse((215, 133, 425, 343), fill=(0, 0, 0, 90))
    sdraw.pieslice((120, 370, 520, 760), 180, 360, fill=(0, 0, 0, 90))
    img.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(20)))
    draw.ellipse((215, 133, 425, 343), fill=(247, 248, 250, 224))
    draw.pieslice((120, 370, 520, 760), 180, 360, fill=(247, 248, 250, 212))
    draw.pieslice((170, 440, 470, 760), 180, 360, fill=(*base, 186))
    initials = "".join(part[0] for part in name.split()[:2])
    draw.text((320, 564), initials, fill=(*accent, 236), font=font(52, bold=True, serif=True), anchor="mm")
    img = add_noise(img, 14)
    img.save(OUT / f"portrait-{idx + 1}.png", optimize=True)


def blog(title: str, idx: int) -> None:
    w, h = 1200, 760
    img = gradient((w, h), [(0, (7, 18, 33)), (0.55, NAVY), (1, (16, 24, 34))]).convert("RGBA")
    radial_glow(img, (950, 160), 430, GOLD, 0.28)
    draw = ImageDraw.Draw(img, "RGBA")
    rounded_rect(draw, (110, 130, 530, 605), 18, (247, 248, 250, 34), (255, 255, 255, 26))
    rounded_rect(draw, (165, 190, 475, 228), 7, (*GOLD, 144))
    for y, width, alpha in [(265, 250, 80), (315, 295, 56), (365, 210, 46)]:
        rounded_rect(draw, (165, y, 165 + width, y + 24), 5, (255, 255, 255, alpha))
    points = [(610, 610), (790, 265), (930, 455), (1025, 300), (1180, 610)]
    draw.line(points, fill=(*GOLD, 136), width=8, joint="curve")
    draw.polygon([(610, 610), (790, 265), (930, 455), (1025, 300), (1180, 610)], fill=(247, 248, 250, 42))
    for point in points[1:-1]:
        draw.ellipse((point[0] - 13, point[1] - 13, point[0] + 13, point[1] + 13), fill=(*GOLD, 255))
    draw.text((108, 680), title, fill=(255, 255, 255, 242), font=font(42, bold=True, serif=True), anchor="ls")
    save_jpg(add_noise(img), f"blog-{idx + 1}.jpg", 90)


def main() -> None:
    hero()
    about()
    for idx, name in enumerate(["Altura One", "The Meridian", "Aurum Villas", "Capital Greens", "Skyline Offices", "Harbor Residences"]):
        property_image(name, idx)
    for idx, name in enumerate(["Arjun Mehta", "Nisha Rao", "Kabir Shah", "Mira Kapoor", "Rahul Sethi", "Anika Verma"]):
        portrait(name, idx)
    for idx, title in enumerate(["Market Intelligence", "Luxury Yield Thesis", "Smart City Capital"]):
        blog(title, idx)


if __name__ == "__main__":
    main()
