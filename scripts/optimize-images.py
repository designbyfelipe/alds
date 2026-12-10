#!/usr/bin/env python3
"""
ALD'S image optimization workflow.

Creates responsive AVIF, WebP and JPEG derivatives for the photographs used by
the site. Source originals are never modified.

Requirements:
    pip install Pillow pillow-avif-plugin

Usage (from the repository root):
    python scripts/optimize-images.py

Output:
    assets/images/optimized/<descriptive-name>-<width>.<avif|webp|jpg>
    assets/images/social/alds-social-1200x630.jpg
"""

from pathlib import Path
from PIL import Image, ImageOps

try:
    import pillow_avif  # noqa: F401  (registers the AVIF plugin)
    AVIF = True
except ImportError:
    AVIF = False

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "images"
OUT = SRC / "optimized"
SOCIAL = SRC / "social"

# Descriptive output name: (source file, widths, AVIF quality, WebP quality)
IMAGES = {
    "alds-live-14-hero": ("ALDS LIVE (14).jpeg", [640, 960, 1280], 50, 76),
    "alds-live-07-live-performance": ("ALDS LIVE (7).jpeg", [480, 768, 1280], 50, 76),
    "alds-live-05-listening": ("ALDS LIVE (5).jpeg", [480, 768, 1280], 50, 76),
    "alds-live-16-art-context": ("ALDS LIVE (16).jpeg", [480, 720, 853], 50, 76),
    "tour-2022-map": ("tour-map-2022.webp", [320, 480, 768], 52, 78),
    "tour-2026-north-america": ("tour-2026-north-america.png", [320, 480, 768], 52, 78),
    "tour-2026-europe": ("tour-2026-europe.png", [320, 480, 768], 52, 78),
    "tour-2025": ("tour-2025.png", [320, 480, 768], 52, 78),
    "alds-album-artwork": ("presskit-cover.webp", [480, 768, 1200], 52, 80),
    "alds-lost-soul-still": ("lost-soul-thumbnail.jpg", [480, 768, 1280], 50, 76),
    "alds-3060-over-fear-still": ("3060-thumbnail.jpg", [480, 768, 1280], 50, 76),
    "alds-ninho-still": ("ninho-thumbnail.jpg", [480, 768, 1280], 50, 76),
    "alds-sal-still": ("sal-thumbnail.jpg", [480, 768, 1280], 50, 76),
    "alds-jack-daniels-session": ("jack-session.webp", [480, 768, 1280], 50, 76),
    "alex-vinicius-portrait": ("ALDS PROMO.jpeg", [480, 768, 1200, 1600], 50, 78),
}

POSTERS = {
    "alds-live-fragment-01-poster": ("alds-vid-01-still.jpg", [480], 78),
    "alds-live-fragment-02-poster": ("alds-vid-02-still.jpg", [480, 720], 78),
    "alds-live-fragment-03-poster": ("alds-vid-03-still.jpg", [480, 720], 78),
    "alds-feature-session-poster": ("alds-feature-session-still.jpg", [640, 960, 1280], 80),
}

SOCIAL_SOURCE = "ALDS LIVE (14).jpeg"


def load(path: Path) -> Image.Image:
    with Image.open(path) as im:
        return ImageOps.exif_transpose(im).convert("RGB")


def save_variants(im: Image.Image, name: str, width: int, avif_q: int, webp_q: int) -> None:
    height = round(im.height * width / im.width)
    resized = im if width >= im.width else im.resize((width, height), Image.LANCZOS)
    base = OUT / f"{name}-{width}"
    resized.save(f"{base}.jpg", "JPEG", quality=82, optimize=True, progressive=True)
    resized.save(f"{base}.webp", "WEBP", quality=webp_q, method=6)
    if AVIF:
        resized.save(f"{base}.avif", "AVIF", quality=avif_q)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    SOCIAL.mkdir(parents=True, exist_ok=True)

    for name, (filename, widths, avif_q, webp_q) in IMAGES.items():
        source = SRC / filename
        if not source.exists():
            print(f"missing: {source}")
            continue
        im = load(source)
        for width in widths:
            save_variants(im, name, min(width, im.width), avif_q, webp_q)
        print(f"{name}: {', '.join(str(min(w, im.width)) for w in widths)}w")

    for name, (filename, widths, webp_q) in POSTERS.items():
        source = SRC / filename
        if not source.exists():
            print(f"missing: {source}")
            continue
        im = load(source)
        for width in widths:
            resized = im if width >= im.width else im.resize(
                (width, round(im.height * width / im.width)), Image.LANCZOS
            )
            base = OUT / f"{name}-{width}"
            resized.save(f"{base}.jpg", "JPEG", quality=82, optimize=True, progressive=True)
            resized.save(f"{base}.webp", "WEBP", quality=webp_q, method=6)
        print(f"{name}: {', '.join(str(min(w, im.width)) for w in widths)}w")

    social_source = SRC / SOCIAL_SOURCE
    if social_source.exists():
        im = load(social_source)
        # 1200 x 630 crop, weighted slightly above centre to preserve the figure.
        social = ImageOps.fit(im, (1200, 630), method=Image.LANCZOS, centering=(0.5, 0.45))
        social.save(SOCIAL / "alds-social-1200x630.jpg", "JPEG", quality=88, optimize=True, progressive=True)
        social.save(SOCIAL / "alds-social-1200x630.webp", "WEBP", quality=84, method=6)
        print("social: 1200x630")


if __name__ == "__main__":
    main()
