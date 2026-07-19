#!/usr/bin/env python3
"""Generate Venturas Instagram carousel PNGs (1080x1350) from CSV."""

from __future__ import annotations

import csv
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
CSV_DIR = ROOT / "content" / "canva"
OUT_DIR = ROOT / "content" / "exports"
LOGO = ROOT / "public" / "assets" / "logo_venturas_horizontal.png"
FONT_PATH = Path("/Users/agustin/Library/Fonts/Inter-VariableFont_opsz,wght.ttf")

W, H = 1080, 1350
BG = (13, 13, 26)  # #0D0D1A
VIOLET = (123, 47, 247)
PINK = (255, 110, 199)
WHITE = (255, 255, 255)
MUTED = (180, 180, 200)


def load_font(size: int, weight: int = 700) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(FONT_PATH), size)
    try:
        font.set_variation_by_axes([size, weight])  # opsz, wght
    except Exception:
        try:
            font.set_variation_by_axes([weight])
        except Exception:
            pass
    return font


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont, max_width: int) -> list[str]:
    words = text.split()
    if not words:
        return [""]
    lines: list[str] = []
    current = words[0]
    for word in words[1:]:
        trial = f"{current} {word}"
        if draw.textlength(trial, font=font) <= max_width:
            current = trial
        else:
            lines.append(current)
            current = word
    lines.append(current)
    return lines


def vertical_gradient(size: tuple[int, int], top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    w, h = size
    img = Image.new("RGB", size)
    px = img.load()
    for y in range(h):
        t = y / max(h - 1, 1)
        r = int(top[0] + (bottom[0] - top[0]) * t)
        g = int(top[1] + (bottom[1] - top[1]) * t)
        b = int(top[2] + (bottom[2] - top[2]) * t)
        for x in range(w):
            px[x, y] = (r, g, b)
    return img


def draw_orb(base: Image.Image, cx: int, cy: int, radius: int, color: tuple[int, int, int], alpha: int = 90) -> None:
    orb = Image.new("RGBA", (radius * 2, radius * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(orb)
    d.ellipse((0, 0, radius * 2 - 1, radius * 2 - 1), fill=(*color, alpha))
    orb = orb.filter(ImageFilter.GaussianBlur(radius // 3))
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    layer.paste(orb, (cx - radius, cy - radius), orb)
    composed = Image.alpha_composite(base.convert("RGBA"), layer)
    base.paste(composed.convert("RGB"))


def draw_gradient_bar(draw: ImageDraw.ImageDraw, x: int, y: int, width: int, height: int) -> None:
    for i in range(width):
        t = i / max(width - 1, 1)
        r = int(VIOLET[0] + (PINK[0] - VIOLET[0]) * t)
        g = int(VIOLET[1] + (PINK[1] - VIOLET[1]) * t)
        b = int(VIOLET[2] + (PINK[2] - VIOLET[2]) * t)
        draw.rectangle((x + i, y, x + i, y + height), fill=(r, g, b))


def draw_rounded_rect(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    radius: int,
    fill: tuple[int, int, int] | tuple[int, int, int, int],
) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def render_slide(row: dict[str, str], index: int, total: int) -> Image.Image:
    img = Image.new("RGB", (W, H), BG)
    draw_orb(img, 920, 160, 340, VIOLET, 95)
    draw_orb(img, 140, 1220, 380, PINK, 75)
    draw_orb(img, 700, 900, 220, VIOLET, 40)

    # soft bottom vignette for presence
    rgba = img.convert("RGBA")
    bottom = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bottom)
    for i in range(320):
        y = H - 320 + i
        alpha = int(130 * (i / 319))
        bd.line((0, y, W, y), fill=(6, 6, 14, alpha))
    img = Image.alpha_composite(rgba, bottom).convert("RGB")
    draw = ImageDraw.Draw(img)

    # top accent line
    draw_gradient_bar(draw, 72, 0, W - 144, 8)

    # logo
    if LOGO.exists():
        logo = Image.open(LOGO).convert("RGBA")
        logo_h = 52
        ratio = logo_h / logo.height
        logo = logo.resize((int(logo.width * ratio), logo_h), Image.Resampling.LANCZOS)
        img.paste(logo, (72, 52), logo)

    # slide counter
    counter_font = load_font(22, 600)
    counter = f"{index}/{total}"
    cw = draw.textlength(counter, font=counter_font)
    draw.text((W - 72 - cw, 64), counter, font=counter_font, fill=MUTED)

    eyebrow = (row.get("eyebrow") or "").strip()
    title = (row.get("title") or "").strip()
    body = (row.get("body") or "").strip()
    cta = (row.get("cta") or "").strip()
    footer = (row.get("footer") or "venturas.uy").strip()

    # Larger type for more presence
    title_font = load_font(78 if len(title) < 36 else (68 if len(title) < 52 else 56), 800)
    body_font = load_font(38, 500)
    eyebrow_font = load_font(30, 700)
    title_lines = wrap_text(draw, title, title_font, W - 144)
    body_lines = wrap_text(draw, body, body_font, W - 144) if body else []

    block_h = 0
    if eyebrow:
        block_h += 70 + 4 + 48
    block_h += len(title_lines) * int(title_font.size * 1.18)
    if body_lines:
        block_h += 40 + len(body_lines) * int(body_font.size * 1.35)
    if cta:
        block_h += 110

    # Bias slightly above center so short slides don't feel empty at the top
    safe_top, safe_bottom = 210, H - 240
    available = safe_bottom - safe_top
    y = safe_top + max(40, int((available - block_h) * 0.32))

    if eyebrow:
        draw.text((72, y), eyebrow.upper(), font=eyebrow_font, fill=PINK)
        y += 64
        draw_gradient_bar(draw, 72, y, 140, 5)
        y += 48

    for line in title_lines:
        draw.text((72, y), line, font=title_font, fill=WHITE)
        y += int(title_font.size * 1.18)

    if body_lines:
        y += 36
        for line in body_lines:
            draw.text((72, y), line, font=body_font, fill=MUTED)
            y += int(body_font.size * 1.35)

    if cta:
        btn_font = load_font(30, 700)
        pad_x, pad_y = 40, 24
        tw = draw.textlength(cta, font=btn_font)
        bw, bh = int(tw + pad_x * 2), 32 + pad_y * 2
        bx, by = 72, min(y + 56, H - 220)
        draw_rounded_rect(draw, (bx, by, bx + bw, by + bh), 999, VIOLET)
        draw_gradient_bar(draw, bx, by, bw, 5)
        draw.text((bx + pad_x, by + pad_y - 2), cta, font=btn_font, fill=WHITE)

    # footer
    footer_font = load_font(24, 600)
    draw.text((72, H - 96), footer, font=footer_font, fill=MUTED)

    # bottom dots
    dots_y = H - 52
    for i in range(total):
        dx = 72 + i * 24
        color = PINK if i + 1 == index else (60, 60, 80)
        r = 6 if i + 1 == index else 4
        draw.ellipse((dx - r, dots_y - r, dx + r, dots_y + r), fill=color)

    return img


def generate_from_csv(csv_path: Path, out_subdir: str) -> list[Path]:
    rows: list[dict[str, str]] = []
    with csv_path.open(newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        rows = list(reader)

    dest = OUT_DIR / out_subdir
    dest.mkdir(parents=True, exist_ok=True)
    paths: list[Path] = []
    for i, row in enumerate(rows, start=1):
        slide = render_slide(row, i, len(rows))
        out = dest / f"slide-{i:02d}.png"
        slide.save(out, "PNG", optimize=True)
        paths.append(out)
        print(f"✓ {out.relative_to(ROOT)}")
    return paths


def main() -> None:
    pieces = [
        ("carrusel-01-7-senales.csv", "carrusel-01-7-senales"),
        ("carrusel-02-analisis-a-medida.csv", "carrusel-02-analisis-a-medida"),
        ("carrusel-03-gastronomia.csv", "carrusel-03-gastronomia"),
        ("carrusel-04-retail-pos.csv", "carrusel-04-retail-pos"),
        ("carrusel-05-antes-despues.csv", "carrusel-05-antes-despues"),
        ("carrusel-06-integraciones.csv", "carrusel-06-integraciones"),
        ("carrusel-07-ia-sin-humo.csv", "carrusel-07-ia-sin-humo"),
        ("carrusel-08-proceso.csv", "carrusel-08-proceso"),
        ("carrusel-09-portfolio-gastro.csv", "carrusel-09-portfolio-gastro"),
        ("caso-vesta.csv", "caso-vesta"),
        ("caso-smashed-burgers.csv", "caso-smashed-burgers"),
        ("caso-casa-miguel.csv", "caso-casa-miguel"),
        ("caso-pyro.csv", "caso-pyro"),
        ("caso-pos.csv", "caso-pos"),
        ("post-01-oferta-analisis.csv", "post-01-oferta-analisis"),
        ("post-02-software-correcto.csv", "post-02-software-correcto"),
        ("post-05-sin-brief.csv", "post-05-sin-brief"),
        ("post-06-que-no-construir.csv", "post-06-que-no-construir"),
    ]
    for csv_name, folder in pieces:
        csv_path = CSV_DIR / csv_name
        if not csv_path.exists():
            print(f"skip missing {csv_path}")
            continue
        print(f"\n→ {folder}")
        generate_from_csv(csv_path, folder)
    print(f"\nListo. Exportados en {OUT_DIR}")


if __name__ == "__main__":
    main()
