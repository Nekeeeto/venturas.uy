#!/usr/bin/env python3
"""Generate Venturas Instagram highlight covers (1080²) and stories (1080x1920)."""

from __future__ import annotations

import csv
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]
CSV_DIR = ROOT / "content" / "canva"
OUT_DIR = ROOT / "content" / "exports" / "highlights"
LOGO = ROOT / "public" / "assets" / "logo_venturas_horizontal.png"
FONT_PATH = Path("/Users/agustin/Library/Fonts/Inter-VariableFont_opsz,wght.ttf")

BG = (13, 13, 26)
VIOLET = (123, 47, 247)
PINK = (255, 110, 199)
WHITE = (255, 255, 255)
MUTED = (180, 180, 200)

STORY_W, STORY_H = 1080, 1920
COVER_SIZE = 1080


def load_font(size: int, weight: int = 700) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(FONT_PATH), size)
    try:
        font.set_variation_by_axes([size, weight])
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


def draw_rounded_rect(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], radius: int, fill) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def render_story(row: dict[str, str], index: int, total: int) -> Image.Image:
    img = Image.new("RGB", (STORY_W, STORY_H), BG)
    draw_orb(img, 880, 320, 320, VIOLET, 70)
    draw_orb(img, 200, 1600, 360, PINK, 50)
    draw = ImageDraw.Draw(img)

    # Safe zones for IG UI
    pad_x = 72
    safe_top = 220
    safe_bottom = STORY_H - 280

    draw_gradient_bar(draw, pad_x, 120, STORY_W - pad_x * 2, 6)

    if LOGO.exists():
        logo = Image.open(LOGO).convert("RGBA")
        logo_h = 44
        ratio = logo_h / logo.height
        logo = logo.resize((int(logo.width * ratio), logo_h), Image.Resampling.LANCZOS)
        img.paste(logo, (pad_x, 148), logo)

    counter_font = load_font(22, 600)
    counter = f"{index}/{total}"
    cw = draw.textlength(counter, font=counter_font)
    draw.text((STORY_W - pad_x - cw, 158), counter, font=counter_font, fill=MUTED)

    eyebrow = (row.get("eyebrow") or "").strip()
    title = (row.get("title") or "").strip()
    body = (row.get("body") or "").strip()
    cta = (row.get("cta") or "").strip()
    footer = (row.get("footer") or "venturas.uy").strip()

    title_size = 68 if len(title) < 36 else 56
    title_font = load_font(title_size, 800)
    body_font = load_font(34, 500)
    eyebrow_font = load_font(26, 700)
    max_w = STORY_W - pad_x * 2

    title_lines = wrap_text(draw, title, title_font, max_w)
    body_lines = wrap_text(draw, body, body_font, max_w) if body else []

    block_h = 0
    if eyebrow:
        block_h += 64 + 4 + 48
    block_h += len(title_lines) * int(title_font.size * 1.2)
    if body_lines:
        block_h += 32 + len(body_lines) * int(body_font.size * 1.35)
    if cta:
        block_h += 100

    y = max(safe_top, safe_top + ((safe_bottom - safe_top) - block_h) // 2)

    if eyebrow:
        draw.text((pad_x, y), eyebrow.upper(), font=eyebrow_font, fill=PINK)
        y += 64
        draw_gradient_bar(draw, pad_x, y, 120, 4)
        y += 48

    for line in title_lines:
        draw.text((pad_x, y), line, font=title_font, fill=WHITE)
        y += int(title_font.size * 1.2)

    if body_lines:
        y += 32
        for line in body_lines:
            draw.text((pad_x, y), line, font=body_font, fill=MUTED)
            y += int(body_font.size * 1.35)

    if cta:
        btn_font = load_font(28, 700)
        pad_bx, pad_by = 36, 22
        tw = draw.textlength(cta, font=btn_font)
        bw, bh = int(tw + pad_bx * 2), 28 + pad_by * 2
        bx, by = pad_x, y + 56
        draw_rounded_rect(draw, (bx, by, bx + bw, by + bh), 999, VIOLET)
        draw_gradient_bar(draw, bx, by, bw, 4)
        draw.text((bx + pad_bx, by + pad_by - 2), cta, font=btn_font, fill=WHITE)

    footer_font = load_font(24, 600)
    draw.text((pad_x, STORY_H - 160), footer, font=footer_font, fill=MUTED)

    dots_y = STORY_H - 110
    for i in range(total):
        dx = pad_x + i * 22
        color = PINK if i + 1 == index else (60, 60, 80)
        r = 5 if i + 1 == index else 4
        draw.ellipse((dx - r, dots_y - r, dx + r, dots_y + r), fill=color)

    return img


def render_cover(label: str) -> Image.Image:
    """Square cover; keep text in center circle for IG crop."""
    img = Image.new("RGB", (COVER_SIZE, COVER_SIZE), BG)
    draw_orb(img, 540, 400, 280, VIOLET, 80)
    draw_orb(img, 540, 720, 260, PINK, 60)
    draw = ImageDraw.Draw(img)

    # Soft ring hint (what IG will crop to)
    cx = cy = COVER_SIZE // 2
    ring_r = 380
    draw.ellipse(
        (cx - ring_r, cy - ring_r, cx + ring_r, cy + ring_r),
        outline=(255, 255, 255, ),
        width=0,
    )
    # subtle circle guide using muted color
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse(
        (cx - ring_r, cy - ring_r, cx + ring_r, cy + ring_r),
        outline=(*PINK, 40),
        width=3,
    )
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Small V mark / brand
    brand_font = load_font(22, 700)
    brand = "VENTURAS"
    bw = draw.textlength(brand, font=brand_font)
    draw.text(((COVER_SIZE - bw) / 2, cy - 120), brand, font=brand_font, fill=MUTED)

    draw_gradient_bar(draw, int(cx - 40), cy - 80, 80, 4)

    label_font = load_font(64 if len(label) < 10 else 52, 800)
    lines = wrap_text(draw, label, label_font, 520)
    line_h = int(label_font.size * 1.15)
    total_h = len(lines) * line_h
    y = cy - total_h // 2 + 20
    for line in lines:
        lw = draw.textlength(line, font=label_font)
        draw.text(((COVER_SIZE - lw) / 2, y), line, font=label_font, fill=WHITE)
        y += line_h

    return img


def generate_stories(csv_name: str, folder: str) -> None:
    csv_path = CSV_DIR / csv_name
    rows = list(csv.DictReader(csv_path.open(newline="", encoding="utf-8")))
    dest = OUT_DIR / folder
    dest.mkdir(parents=True, exist_ok=True)
    print(f"\n→ highlights/{folder}")
    for i, row in enumerate(rows, start=1):
        out = dest / f"story-{i:02d}.png"
        render_story(row, i, len(rows)).save(out, "PNG", optimize=True)
        print(f"✓ {out.relative_to(ROOT)}")


def generate_covers() -> None:
    csv_path = CSV_DIR / "highlight-covers.csv"
    dest = OUT_DIR / "covers"
    dest.mkdir(parents=True, exist_ok=True)
    print("\n→ highlights/covers")
    for row in csv.DictReader(csv_path.open(newline="", encoding="utf-8")):
        out = dest / f"{row['id']}.png"
        render_cover(row["label"]).save(out, "PNG", optimize=True)
        print(f"✓ {out.relative_to(ROOT)}")


def main() -> None:
    generate_covers()
    stories = [
        ("highlight-analisis.csv", "analisis"),
        ("highlight-casos.csv", "casos"),
        ("highlight-senales.csv", "senales"),
        ("highlight-faq.csv", "faq"),
        ("highlight-servicios.csv", "servicios"),
        ("highlight-proceso.csv", "proceso"),
        ("highlight-contacto.csv", "contacto"),
    ]
    for csv_name, folder in stories:
        generate_stories(csv_name, folder)
    print(f"\nListo. Highlights en {OUT_DIR}")


if __name__ == "__main__":
    main()
