import os
import textwrap
from PIL import Image, ImageDraw, ImageFont

BASE_UPLOAD = r"C:\Users\priya\.gemini\antigravity\brain\e5ef869c-7833-48ac-8910-4ccd2d4941cf\.user_uploaded"
OUT_MAIN = r"public\images\blogs"
OUT_SCENERY = r"public\images\blogs\scenery"

# Prefer Segoe UI Bold / Arial Bold / Carlito Bold
FONT_BOLD_CANDIDATES = [
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\Carlito-Bold.ttf",
]
FONT_REG_CANDIDATES = [
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arial.ttf",
    r"C:\Windows\Fonts\Carlito-Regular.ttf",
]

def pick_font(candidates):
    for p in candidates:
        if os.path.exists(p):
            return p
    return None

FONT_BOLD = pick_font(FONT_BOLD_CANDIDATES)
FONT_REG = pick_font(FONT_REG_CANDIDATES)

ITEMS = [
    {
        "src": os.path.join(BASE_UPLOAD, "media_1796629411744_dfdde960.jpg"),
        "slug": "cityuhk-campus-kowloon-tong-location",
        "badge": "CITYUHK CAMPUS & LOCATION GUIDE",
        "title": "Understanding the CityUHK Campus and Kowloon Tong Location",
        "subtitle": "MTR Access, MBA Facilities, Daily Life & Student Planning Kit",
    },
    {
        "src": os.path.join(BASE_UPLOAD, "media_1796629396825_2c8c5c04.jpg"),
        "slug": "five-questions-before-choosing-an-mba",
        "badge": "MBA DECISION CHECKLIST",
        "title": "Five Questions to Ask Before Choosing an MBA",
        "subtitle": "Goals, Study Format, Curriculum, Cost & Weighted Scorecard",
    },
    {
        "src": os.path.join(BASE_UPLOAD, "media_1796629404462_6509f2f0.jpg"),
        "slug": "what-does-an-mba-help-you-learn",
        "badge": "MBA SKILLS & CURRICULUM",
        "title": "What Does an MBA Help You Learn?",
        "subtitle": "Finance, Strategy, Marketing, Analytics, AI & Leadership",
    },
]

def add_overlay(item):
    img = Image.open(item["src"]).convert("RGBA")
    w, h = img.size

    # Create dark gradient overlay at bottom 42% for crisp text legibility
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw_ov = ImageDraw.Draw(overlay)

    grad_start = int(h * 0.50)
    for y in range(grad_start, h):
        ratio = (y - grad_start) / (h - grad_start)
        alpha = int(230 * (ratio ** 1.25))
        draw_ov.line([(0, y), (w, y)], fill=(5, 22, 77, alpha))

    # Top-left pill badge backdrop
    title_font_size = max(34, int(w * 0.036))
    sub_font_size = max(20, int(w * 0.019))
    badge_font_size = max(16, int(w * 0.015))

    font_title = ImageFont.truetype(FONT_BOLD, title_font_size) if FONT_BOLD else ImageFont.load_default()
    font_sub = ImageFont.truetype(FONT_REG, sub_font_size) if FONT_REG else ImageFont.load_default()
    font_badge = ImageFont.truetype(FONT_BOLD, badge_font_size) if FONT_BOLD else ImageFont.load_default()

    # Compose overlay
    combined = Image.alpha_composite(img, overlay)
    draw = ImageDraw.Draw(combined)

    margin_x = int(w * 0.05)

    # Wrap title
    wrapped_lines = textwrap.wrap(item["title"], width=38)
    line_height = int(title_font_size * 1.18)
    total_text_h = len(wrapped_lines) * line_height + int(sub_font_size * 1.8) + int(badge_font_size * 2.2)

    start_y = h - total_text_h - int(h * 0.06)

    # Draw gold badge pill
    badge_text = f"MBA WIZARDS  |  {item['badge']}"
    bbox = draw.textbbox((0, 0), badge_text, font=font_badge)
    bw = bbox[2] - bbox[0]
    bh = bbox[3] - bbox[1]
    pad_x, pad_y = 16, 8
    draw.rounded_rectangle(
        [margin_x, start_y, margin_x + bw + pad_x * 2, start_y + bh + pad_y * 2],
        radius=8,
        fill=(201, 168, 76, 255),
    )
    draw.text((margin_x + pad_x, start_y + pad_y - 2), badge_text, font=font_badge, fill=(5, 22, 77, 255))

    # Draw title lines
    cur_y = start_y + bh + pad_y * 2 + int(h * 0.022)
    for line in wrapped_lines:
        draw.text((margin_x + 2, cur_y + 2), line, font=font_title, fill=(0, 0, 0, 180))
        draw.text((margin_x, cur_y), line, font=font_title, fill=(255, 255, 255, 255))
        cur_y += line_height

    # Draw subtitle
    cur_y += int(h * 0.012)
    draw.text((margin_x, cur_y), item["subtitle"], font=font_sub, fill=(226, 232, 240, 245))

    # Save as high-quality JPEG
    out_rgb = combined.convert("RGB")
    p1 = os.path.join(OUT_MAIN, f"{item['slug']}.jpg")
    p2 = os.path.join(OUT_SCENERY, f"{item['slug']}.jpg")
    out_rgb.save(p1, "JPEG", quality=92)
    out_rgb.save(p2, "JPEG", quality=92)
    print(f"Saved {p1} ({out_rgb.size[0]}x{out_rgb.size[1]})")

for it in ITEMS:
    add_overlay(it)
