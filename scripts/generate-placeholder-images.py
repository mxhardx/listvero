#!/usr/bin/env python3
"""Generate branded cover art (JPEG) for Listvero.

Every image gets a dark gradient, a faint blueprint grid, an accent glow, a
category motif drawn with vector primitives (supersampled for clean edges),
and the tool / hub title set in a serif face. Output filenames follow the
SEO pattern documented in CONTENT_GUIDE.md.

Usage: python3 scripts/generate-placeholder-images.py   (requires Pillow)
"""
from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public" / "images"
SS = 2  # supersampling factor

SERIF_BOLD = [
    "/System/Library/Fonts/Supplemental/Georgia Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
]
SANS = [
    "/System/Library/Fonts/Helvetica.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
]
SANS_BOLD = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]


def font(candidates: list[str], size: int) -> ImageFont.ImageFont:
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


# (slug, category, display name, gradient top, accent)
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
    ("wireshark", "networking", "Wireshark", "#0b1d2e", "#c9a962"),
    ("nmap", "networking", "Nmap", "#10161f", "#d4af37"),
    ("zabbix", "monitoring", "Zabbix", "#1a0f12", "#c9a962"),
    ("gpozaurr", "group-policy", "GPOZaurr", "#0e1f1a", "#e8c547"),
    ("hayabusa", "logging-siem", "Hayabusa", "#161120", "#d4af37"),
    ("restic", "backup-recovery", "restic", "#0f1a26", "#c9a962"),
    ("velociraptor", "logging-siem", "Velociraptor", "#1a1520", "#c9a962"),
    ("grafana", "monitoring", "Grafana", "#0f1a24", "#d4af37"),
    ("ansible-for-windows", "patching-deployment", "Ansible for Windows", "#10201a", "#c9a962"),
    ("keepassxc", "security-hardening", "KeePassXC", "#18140f", "#e8c547"),
    ("sysmon-config", "logging-siem", "sysmon-config", "#12100e", "#c9a962"),
    ("librenms", "monitoring", "LibreNMS", "#0e1c18", "#d4af37"),
    ("testimo", "active-directory", "Testimo", "#0f2925", "#e8c547"),
    ("checkmk", "monitoring", "Checkmk", "#1a1214", "#c9a962"),
    ("sysinternals-suite-download", "troubleshooting", "Sysinternals Suite Download", "#0e1a26", "#c9a962"),
    ("sysinternals-suite-tools-list", "troubleshooting", "Sysinternals Tools List", "#12161f", "#d4af37"),
    ("process-explorer", "troubleshooting", "Process Explorer", "#101c22", "#e8c547"),
    ("autoruns", "troubleshooting", "Autoruns", "#1a1612", "#c9a962"),
    ("procmon", "troubleshooting", "Process Monitor", "#0f1820", "#d4af37"),
    ("psexec", "remote-access", "PsExec", "#1c1410", "#e8c547"),
    ("nmap-download-windows", "networking", "Nmap Download for Windows", "#10161f", "#c9a962"),
    ("nmap-commands-cheat-sheet", "networking", "Nmap Commands Cheat Sheet", "#0e1a1c", "#d4af37"),
    ("nmap-port-scanning-guide", "networking", "Nmap Port Scanning Guide", "#121820", "#e8c547"),
    ("zenmap-guide", "networking", "Zenmap Guide", "#0f1c24", "#c9a962"),
    ("nmap-ping-scan-host-discovery", "networking", "Nmap Ping Scan", "#101a1a", "#d4af37"),
    ("ncat-nping-ndiff-guide", "networking", "Ncat, Nping and Ndiff", "#141a22", "#e8c547"),
    ("best-free-active-directory-tools", "active-directory", "Best Free AD Tools", "#0f2925", "#c9a962"),
    ("how-to-find-locked-out-account-active-directory", "active-directory", "AD Account Lockouts", "#12161c", "#d4af37"),
    ("how-to-check-active-directory-replication-health", "active-directory", "AD Replication Health", "#0e1f1a", "#e8c547"),
    ("free-network-monitoring-tools-for-windows", "monitoring", "Free Network Monitoring", "#0f1a24", "#c9a962"),
    ("best-free-patch-management-tools-for-windows", "patching-deployment", "Free Patch Management", "#10201a", "#d4af37"),
    ("rammap", "troubleshooting", "RAMMap", "#14101e", "#c9a962"),
    ("tcpview", "networking", "TCPView", "#0f1a22", "#d4af37"),
    ("procdump", "troubleshooting", "ProcDump", "#1e1210", "#c9a962"),
    ("bginfo", "inventory-asset-management", "BgInfo", "#101e18", "#d4af37"),
    ("pstools-commands", "remote-access", "PsTools Commands", "#16161e", "#c9a962"),
    ("angry-ip-scanner", "networking", "Angry IP Scanner", "#10181e", "#d4af37"),
    ("nmap-nse-scripts", "networking", "Nmap NSE Scripts", "#121a24", "#c9a962"),
    ("nmap-os-detection", "networking", "Nmap OS Detection", "#0e1c20", "#d4af37"),
    ("dcdiag", "active-directory", "DCDiag", "#101a14", "#c9a962"),
    ("sysinternals-live", "troubleshooting", "Sysinternals Live", "#1a1410", "#d4af37"),
    ("advanced-ip-scanner", "networking", "Advanced IP Scanner", "#0f1a24", "#c9a962"),
    ("putty", "remote-access", "PuTTY", "#161216", "#d4af37"),
    ("winscp", "remote-access", "WinSCP", "#10181e", "#e8c547"),
    ("windirstat", "troubleshooting", "WinDirStat", "#0f1a24", "#c9a962"),
    ("mobaxterm", "remote-access", "MobaXterm", "#141820", "#d4af37"),
    ("rsat", "active-directory", "RSAT", "#0f2925", "#e8c547"),
    ("wiztree", "troubleshooting", "WizTree", "#0e1c1f", "#e8c547"),
    ("treesize", "troubleshooting", "TreeSize", "#101820", "#c9a962"),
    ("mremoteng", "remote-access", "mRemoteNG", "#151a22", "#d4af37"),
    ("tera-term", "remote-access", "Tera Term", "#101820", "#c9a962"),
    ("windows-admin-center", "active-directory", "Windows Admin Center", "#0f2925", "#e8c547"),
    ("zoomit", "troubleshooting", "ZoomIt", "#141820", "#d4af37"),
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

CATEGORY_LABEL = dict(CATEGORIES)


def rgb(hex_color: str, alpha: int = 255):
    h = hex_color.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), alpha)


def gradient(w: int, h: int, top: str, bottom: str) -> Image.Image:
    img = Image.new("RGBA", (w, h))
    px = ImageDraw.Draw(img)
    t, b = rgb(top), rgb(bottom)
    for y in range(h):
        k = y / max(h - 1, 1)
        px.line([(0, y), (w, y)], fill=tuple(int(t[i] * (1 - k) + b[i] * k) for i in range(3)) + (255,))
    return img


def glow(img: Image.Image, cx: int, cy: int, radius: int, color: str, alpha: int):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ImageDraw.Draw(layer).ellipse([cx - radius, cy - radius, cx + radius, cy + radius], fill=rgb(color, alpha))
    layer = layer.filter(ImageFilter.GaussianBlur(radius * 0.55))
    img.alpha_composite(layer)


def grid(img: Image.Image, step: int, color: str, alpha: int):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    w, h = img.size
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=rgb(color, alpha), width=1)
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=rgb(color, alpha), width=1)
    img.alpha_composite(layer)


# ---------------------------------------------------------------- motifs
# Each motif draws inside a square box (x, y, size) with accent colour.

def _node(d, x, y, r, accent, fill=True):
    d.ellipse([x - r, y - r, x + r, y + r], outline=rgb(accent), width=max(2, r // 5),
              fill=rgb("#0b0b0c") if fill else None)


def m_tree(d, x, y, s, a):  # Active Directory: domain tree
    w = max(3, s // 60)
    top = (x + s * 0.5, y + s * 0.14)
    mids = [(x + s * 0.22, y + s * 0.46), (x + s * 0.78, y + s * 0.46)]
    leaves = [(x + s * 0.08, y + s * 0.82), (x + s * 0.34, y + s * 0.82),
              (x + s * 0.66, y + s * 0.82), (x + s * 0.92, y + s * 0.82)]
    for m, ls in zip(mids, (leaves[:2], leaves[2:])):
        d.line([top, m], fill=rgb(a, 170), width=w)
        for l in ls:
            d.line([m, l], fill=rgb(a, 170), width=w)
    _node(d, *top, s // 11, a)
    for m in mids:
        _node(d, *m, s // 14, a)
    for l in leaves:
        _node(d, *l, s // 20, a)


def m_terminal(d, x, y, s, a):  # PowerShell
    w = max(3, s // 55)
    d.rounded_rectangle([x, y + s * 0.12, x + s, y + s * 0.88], radius=s // 14, outline=rgb(a), width=w,
                        fill=rgb("#0b0b0c", 200))
    d.line([(x, y + s * 0.28), (x + s, y + s * 0.28)], fill=rgb(a, 120), width=w)
    for i in range(3):
        cx = x + s * (0.07 + 0.06 * i)
        d.ellipse([cx - s * 0.015, y + s * 0.2 - s * 0.015, cx + s * 0.015, y + s * 0.2 + s * 0.015], fill=rgb(a))
    d.line([(x + s * 0.18, y + s * 0.42), (x + s * 0.32, y + s * 0.54), (x + s * 0.18, y + s * 0.66)],
           fill=rgb(a), width=w * 2, joint="curve")
    d.line([(x + s * 0.38, y + s * 0.68), (x + s * 0.58, y + s * 0.68)], fill=rgb(a), width=w * 2)


def m_update(d, x, y, s, a):  # Patching: stacked packages + up arrow
    w = max(3, s // 55)
    for i in range(3):
        yy = y + s * (0.62 - i * 0.2)
        d.rounded_rectangle([x + s * 0.12, yy, x + s * 0.7, yy + s * 0.15], radius=s // 40,
                            outline=rgb(a, 255 - i * 55), width=w)
    ax, ay = x + s * 0.85, y + s * 0.5
    d.line([(ax, ay + s * 0.3), (ax, ay - s * 0.3)], fill=rgb(a), width=w * 2)
    d.line([(ax - s * 0.1, ay - s * 0.18), (ax, ay - s * 0.3), (ax + s * 0.1, ay - s * 0.18)],
           fill=rgb(a), width=w * 2, joint="curve")


def m_remote(d, x, y, s, a):  # Remote access: two screens linked
    w = max(3, s // 55)
    d.rounded_rectangle([x, y + s * 0.2, x + s * 0.55, y + s * 0.56], radius=s // 40, outline=rgb(a), width=w)
    d.line([(x + s * 0.275, y + s * 0.56), (x + s * 0.275, y + s * 0.68)], fill=rgb(a), width=w)
    d.line([(x + s * 0.17, y + s * 0.68), (x + s * 0.38, y + s * 0.68)], fill=rgb(a), width=w)
    d.rounded_rectangle([x + s * 0.5, y + s * 0.4, x + s * 1.0, y + s * 0.72], radius=s // 40,
                        outline=rgb(a, 200), width=w, fill=rgb("#0b0b0c", 220))
    for i in range(5):
        cx = x + s * (0.5 + 0.0) + s * 0.1 * i - s * 0.18
        d.ellipse([cx - 4, y + s * 0.3 - 4, cx + 4, y + s * 0.3 + 4], fill=rgb(a, 120))
    d.line([(x + s * 0.55, y + s * 0.38), (x + s * 0.6, y + s * 0.5), (x + s * 0.66, y + s * 0.46),
            (x + s * 0.72, y + s * 0.6)], fill=rgb(a), width=w, joint="curve")


def m_chart(d, x, y, s, a):  # Monitoring: pulse chart
    w = max(3, s // 55)
    d.line([(x, y + s * 0.1), (x, y + s * 0.88), (x + s, y + s * 0.88)], fill=rgb(a, 150), width=w)
    for i in range(1, 4):
        yy = y + s * (0.88 - i * 0.2)
        d.line([(x, yy), (x + s, yy)], fill=rgb(a, 50), width=1)
    pts = [(0.0, 0.7), (0.15, 0.62), (0.3, 0.68), (0.42, 0.36), (0.5, 0.78), (0.58, 0.3), (0.7, 0.5),
           (0.82, 0.42), (1.0, 0.2)]
    d.line([(x + s * px, y + s * py) for px, py in pts], fill=rgb(a), width=w * 2, joint="curve")
    px, py = pts[-1]
    _node(d, x + s * px, y + s * py, s // 30, a)


def m_inventory(d, x, y, s, a):  # Inventory: asset tiles + barcode
    w = max(3, s // 55)
    for r in range(2):
        for c in range(3):
            x0 = x + s * (0.02 + c * 0.33)
            y0 = y + s * (0.1 + r * 0.3)
            d.rounded_rectangle([x0, y0, x0 + s * 0.28, y0 + s * 0.24], radius=s // 40,
                                outline=rgb(a, 255 if (r + c) % 2 == 0 else 150), width=w)
    bx = x + s * 0.02
    for i in range(24):
        bw = s * (0.012 if i % 3 else 0.022)
        d.rectangle([bx, y + s * 0.72, bx + bw, y + s * 0.9], fill=rgb(a, 210))
        bx += bw + s * 0.014


def m_shield(d, x, y, s, a):  # Security: shield + check
    w = max(3, s // 45)
    cx = x + s * 0.5
    pts = [(cx, y + s * 0.04), (x + s * 0.88, y + s * 0.2), (x + s * 0.84, y + s * 0.6),
           (cx, y + s * 0.96), (x + s * 0.16, y + s * 0.6), (x + s * 0.12, y + s * 0.2)]
    d.polygon(pts, fill=rgb("#0b0b0c", 200), outline=rgb(a))
    d.line(pts + [pts[0]], fill=rgb(a), width=w, joint="curve")
    d.line([(cx - s * 0.2, y + s * 0.48), (cx - s * 0.05, y + s * 0.62), (cx + s * 0.22, y + s * 0.34)],
           fill=rgb(a), width=w * 2, joint="curve")


def m_logs(d, x, y, s, a):  # Logging: log lines + magnifier
    w = max(3, s // 60)
    for i in range(8):
        yy = y + s * (0.1 + i * 0.1)
        ln = s * (0.75 - (i * 37 % 5) * 0.08)
        d.line([(x, yy), (x + s * 0.06, yy)], fill=rgb(a), width=w)
        d.line([(x + s * 0.1, yy), (x + s * 0.1 + ln * 0.8, yy)], fill=rgb(a, 110 + (i % 3) * 40), width=w)
    cx, cy, r = x + s * 0.72, y + s * 0.66, s * 0.17
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=rgb(a), width=w * 2, fill=rgb("#0b0b0c", 190))
    d.line([(cx + r * 0.7, cy + r * 0.7), (cx + r * 1.7, cy + r * 1.7)], fill=rgb(a), width=w * 3)


def m_backup(d, x, y, s, a):  # Backup: DB cylinder + restore arrow
    w = max(3, s // 55)
    cx, cw = x + s * 0.4, s * 0.62
    for i in range(3):
        yy = y + s * (0.2 + i * 0.2)
        d.ellipse([cx - cw / 2, yy - s * 0.07, cx + cw / 2, yy + s * 0.07], outline=rgb(a, 255 - i * 40), width=w)
        d.line([(cx - cw / 2, yy), (cx - cw / 2, yy + s * 0.2)], fill=rgb(a), width=w)
        d.line([(cx + cw / 2, yy), (cx + cw / 2, yy + s * 0.2)], fill=rgb(a), width=w)
    bb = [x + s * 0.55, y + s * 0.42, x + s * 1.0, y + s * 0.87]
    d.arc(bb, 40, 320, fill=rgb(a), width=w * 2)
    ex, ey = (bb[0] + bb[2]) / 2 + (bb[2] - bb[0]) / 2 * math.cos(math.radians(40)), \
        (bb[1] + bb[3]) / 2 + (bb[3] - bb[1]) / 2 * math.sin(math.radians(40))
    d.polygon([(ex - s * 0.08, ey - s * 0.03), (ex + s * 0.06, ey - s * 0.07), (ex + s * 0.03, ey + s * 0.07)],
              fill=rgb(a))


def m_network(d, x, y, s, a):  # Networking: mesh
    w = max(3, s // 70)
    pts = [(0.5, 0.5), (0.15, 0.22), (0.85, 0.2), (0.12, 0.78), (0.88, 0.8), (0.5, 0.08), (0.5, 0.94)]
    edges = [(0, 1), (0, 2), (0, 3), (0, 4), (0, 5), (0, 6), (1, 5), (2, 5), (3, 6), (4, 6), (1, 3), (2, 4)]
    P = [(x + s * px, y + s * py) for px, py in pts]
    for i, j in edges:
        d.line([P[i], P[j]], fill=rgb(a, 140), width=w)
    for i, p in enumerate(P):
        _node(d, *p, s // 12 if i == 0 else s // 22, a)


def m_search(d, x, y, s, a):  # Troubleshooting: magnifier + pulse
    w = max(3, s // 45)
    cx, cy, r = x + s * 0.44, y + s * 0.44, s * 0.32
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=rgb(a), width=w * 2, fill=rgb("#0b0b0c", 190))
    d.line([(cx + r * 0.72, cy + r * 0.72), (x + s * 0.95, y + s * 0.95)], fill=rgb(a), width=w * 3)
    d.line([(cx - r * 0.6, cy), (cx - r * 0.25, cy), (cx - r * 0.1, cy - r * 0.45), (cx + r * 0.1, cy + r * 0.45),
            (cx + r * 0.25, cy), (cx + r * 0.6, cy)], fill=rgb(a), width=w, joint="curve")


def m_policy(d, x, y, s, a):  # Group Policy: sliders over a document
    w = max(3, s // 55)
    d.rounded_rectangle([x + s * 0.08, y + s * 0.04, x + s * 0.72, y + s * 0.96], radius=s // 30,
                        outline=rgb(a, 160), width=w)
    for i, k in enumerate((0.3, 0.7, 0.45, 0.6)):
        yy = y + s * (0.2 + i * 0.2)
        d.line([(x + s * 0.18, yy), (x + s * 0.62, yy)], fill=rgb(a, 110), width=w)
        _node(d, x + s * (0.18 + 0.44 * k), yy, s // 28, a)
    d.rounded_rectangle([x + s * 0.55, y + s * 0.6, x + s * 1.0, y + s * 0.82], radius=s // 20,
                        outline=rgb(a), width=w, fill=rgb("#0b0b0c", 220))
    _node(d, x + s * 0.89, y + s * 0.71, s // 26, a, fill=False)
    d.ellipse([x + s * 0.86, y + s * 0.68, x + s * 0.92, y + s * 0.74], fill=rgb(a))


MOTIFS = {
    "active-directory": m_tree,
    "powershell": m_terminal,
    "patching-deployment": m_update,
    "remote-access": m_remote,
    "monitoring": m_chart,
    "inventory-asset-management": m_inventory,
    "security-hardening": m_shield,
    "logging-siem": m_logs,
    "backup-recovery": m_backup,
    "networking": m_network,
    "troubleshooting": m_search,
    "group-policy": m_policy,
}


def wrap(draw: ImageDraw.ImageDraw, text: str, fnt, max_w: int) -> list[str]:
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    return lines


def render(path: Path, size, title: str, kicker: str, subtitle: str, top: str, bottom: str, accent: str,
           motif: str | None, motif_side: str = "right"):
    w, h = size[0] * SS, size[1] * SS
    img = gradient(w, h, top, bottom)
    glow(img, int(w * 0.78), int(h * 0.42), int(h * 0.55), accent, 70)
    glow(img, int(w * 0.1), int(h * 1.05), int(h * 0.5), accent, 35)
    grid(img, 48 * SS, accent, 14)
    d = ImageDraw.Draw(img, "RGBA")

    # frame
    m = 24 * SS
    d.rectangle([m, m, w - m, h - m], outline=rgb(accent), width=2 * SS)
    d.rectangle([m + 8 * SS, m + 8 * SS, w - m - 8 * SS, h - m - 8 * SS], outline=rgb("#ffffff", 28), width=SS)

    # motif
    if motif:
        ms = int(h * 0.56)
        mx = int(w * 0.93) - ms if motif_side == "right" else int(w * 0.07)
        my = int(h * 0.2)
        MOTIFS[motif](d, mx, my, ms, accent)

    # text block (left, vertically centred-ish so card overlays never hide it)
    if title:
        pad = 64 * SS
        f_kick = font(SANS_BOLD, 15 * SS)
        f_sub = font(SANS, 22 * SS)
        f_title = font(SERIF_BOLD, 66 * SS if size[0] >= 1100 else 52 * SS)
        max_w = int(w * (0.52 if motif else 0.8))
        lines = wrap(d, title, f_title, max_w)
        while (len(lines) > 2 or max(d.textlength(l, font=f_title) for l in lines) > max_w) and f_title.size > 30 * SS:
            f_title = font(SERIF_BOLD, f_title.size - 4 * SS)
            lines = wrap(d, title, f_title, max_w)
        lh = int(f_title.size * 1.15)
        block_h = 26 * SS + lh * len(lines) + 20 * SS + 30 * SS
        y = int(h * 0.5 - block_h / 2)
        d.text((pad, y), kicker.upper(), fill=rgb(accent), font=f_kick, spacing=0)
        # letter-spaced rule under the kicker
        d.line([(pad, y + 26 * SS), (pad + 56 * SS, y + 26 * SS)], fill=rgb(accent), width=2 * SS)
        y += 38 * SS
        for ln in lines:
            d.text((pad, y), ln, fill=rgb("#f5f5f4"), font=f_title)
            y += lh
        d.text((pad, y + 14 * SS), subtitle, fill=rgb("#d4d4d8", 235), font=f_sub)
        d.text((pad, h - m - 40 * SS), "listvero.com", fill=rgb(accent, 200), font=f_kick)

    out = img.convert("RGB").resize(size, Image.LANCZOS)
    path.parent.mkdir(parents=True, exist_ok=True)
    out.save(path, "JPEG", quality=86, optimize=True, progressive=True)


def main():
    covers, cats = ROOT / "covers", ROOT / "categories"

    render(ROOT / "hero" / "listvero-luxury-sysadmin-editorial-hero.jpg", (1600, 900),
           "", "", "",
           "#050505", "#1a3a34", "#c9a962", "networking")
    render(ROOT / "brand" / "listvero-og-editorial-placeholder.jpg", (1200, 630),
           "Listvero", "Open-source tools for Windows domains", "Reviews for corporate sysadmins",
           "#064e3b", "#09090b", "#d4af37", "active-directory")

    for slug, category, name, top, accent in POSTS:
        render(covers / f"{slug}-{category}-windows-tool-review.jpg", (1200, 675), name,
               f"{CATEGORY_LABEL[category]} review", "Open-source tool review for Windows domains",
               top, "#050505", accent, category)

    for slug, name in CATEGORIES:
        render(cats / f"{slug}-open-source-windows-domain-hub.jpg", (960, 540), name, "Category hub",
               "Open-source tools for Windows domains", "#0c0c0c", "#152520", "#c9a962", slug)

    print("Generated branded images under public/images/")


if __name__ == "__main__":
    main()
