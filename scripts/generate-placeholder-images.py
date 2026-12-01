#!/usr/bin/env python3
"""Generate luxury-styled placeholder JPEGs with SEO-friendly filenames."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public" / "images"

POSTS = [
    ("pingcastle", "active-directory", "PingCastle", "#0f2925", "#c9a962"),
    ("bloodhound-ce", "active-directory", "BloodHound CE", "#1a1423", "#d4af37"),
    ("dbatools", "powershell", "dbatools", "#0d1b2a", "#c9a962"),
    ("pswindowsupdate", "patching-deployment", "PSWindowsUpdate", "#1b263b", "#e8c547"),
    ("meshcentral", "remote-access", "MeshCentral", "#102820", "#c9a962"),
    ("rustdesk", "remote-access", "RustDesk", "#1c1410", "#d4af37"),
    ("glpi", "inventory-asset-management", "GLPI", "#0f1c15", "#c9a962"),
    ("snipe-it", "inventory-asset-management", "Snipe-IT", "#141820", "#e8c547"),
    ("wazuh", "logging-siem", "Wazuh", "#0a1628", "#c9a962"),
    ("sysmon", "logging-siem", "Sysmon", "#12100e", "#d4af37"),
    ("uptime-kuma", "monitoring", "Uptime Kuma", "#0f1820", "#c9a962"),
    ("hardeningkitty", "security-hardening", "HardeningKitty", "#18120f", "#e8c547"),
]

CATEGORIES = [
    ("active-directory", "Active Directory"),
    ("group-policy", "Group Policy"),
    ("powershell", "PowerShell"),
    ("remote-access", "Remote Access"),
    ("monitoring", "Monitoring"),
    ("inventory-asset-management", "Inventory & Assets"),
    ("patching-deployment", "Patching & Deployment"),
    ("security-hardening", "Security & Hardening"),
    ("backup-recovery", "Backup & Recovery"),
    ("logging-siem", "Logging & SIEM"),
    ("networking", "Networking"),
    ("troubleshooting", "Troubleshooting"),
]


def gradient(w: int, h: int, top: str, bottom: str) -> Image.Image:
    img = Image.new("RGB", (w, h), top)
    draw = ImageDraw.Draw(img)
    tr = int(top[1:3], 16)
    tg = int(top[3:5], 16)
    tb = int(top[5:7], 16)
    br = int(bottom[1:3], 16)
    bg = int(bottom[3:5], 16)
    bb = int(bottom[5:7], 16)
    for y in range(h):
        t = y / max(h - 1, 1)
        r = int(tr * (1 - t) + br * t)
        g = int(tg * (1 - t) + bg * t)
        b = int(tb * (1 - t) + bb * t)
        draw.line([(0, y), (w, y)], fill=(r, g, b))
    return img


def draw_luxury_frame(img: Image.Image, title: str, subtitle: str, accent: str):
    w, h = img.size
    draw = ImageDraw.Draw(img)
    draw.rectangle([24, 24, w - 24, h - 24], outline=accent, width=2)
    draw.rectangle([32, 32, w - 32, h - 32], outline="#ffffff22", width=1)
    try:
        font_lg = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia.ttf", 42)
        font_sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia.ttf", 22)
        font_xs = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 16)
    except OSError:
        font_lg = font_sm = font_xs = ImageFont.load_default()
    draw.text((56, h - 160), "LISTVERO", fill=accent, font=font_xs)
    draw.text((56, h - 130), title, fill="#f5f5f4", font=font_lg)
    draw.text((56, h - 72), subtitle, fill="#d4d4d8", font=font_sm)


def save_cover(path: Path, title: str, subtitle: str, top: str, bottom: str, accent: str, size):
    img = gradient(*size, top, bottom)
    draw_luxury_frame(img, title, subtitle, accent)
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "JPEG", quality=88, optimize=True)


def main():
    covers = ROOT / "covers"
    cats = ROOT / "categories"
    hero = ROOT / "hero"
    brand = ROOT / "brand"

    save_cover(
        hero / "listvero-luxury-sysadmin-editorial-hero.jpg",
        "Windows domain tools",
        "Expert open-source reviews",
        "#050505",
        "#1a3a34",
        "#c9a962",
        (1600, 900),
    )
    save_cover(
        brand / "listvero-og-editorial-placeholder.jpg",
        "Listvero",
        "listvero.com",
        "#064e3b",
        "#09090b",
        "#d4af37",
        (1200, 630),
    )

    for slug, category, name, top, accent in POSTS:
        fname = f"{slug}-{category}-windows-tool-review.jpg"
        save_cover(
            covers / fname,
            name,
            f"{category.replace('-', ' ').title()} review",
            top,
            "#050505",
            accent,
            (1200, 675),
        )

    for slug, name in CATEGORIES:
        fname = f"{slug}-open-source-windows-domain-hub.jpg"
        save_cover(
            cats / fname,
            name,
            "Category hub",
            "#0c0c0c",
            "#152520",
            "#c9a962",
            (960, 540),
        )

    print("Generated placeholder images under public/images/")


if __name__ == "__main__":
    main()