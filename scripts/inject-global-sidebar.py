#!/usr/bin/env python3
"""Inject the single shared AVP navigation runtime into every published HTML page."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSS = '<link rel="stylesheet" href="avp-global-sidebar.css?v=20261220-global-nav-v2">'
JS = '<script defer src="avp-global-sidebar.js?v=20261220-global-nav-v2"></script>'
changed = 0
for page in ROOT.rglob("*.html"):
    if any(part.startswith(".") for part in page.relative_to(ROOT).parts):
        continue
    source = page.read_text(encoding="utf-8")
    updated = source
    if "avp-global-sidebar.css" not in updated:
        if "</head>" in updated:
            updated = updated.replace("</head>", "  " + CSS + "\\n</head>", 1)
        else:
            continue
    if "avp-global-sidebar.js" not in updated:
        if "</body>" in updated:
            updated = updated.replace("</body>", "  " + JS + "\\n</body>", 1)
        else:
            updated += "\\n" + JS + "\\n"
    if updated != source:
        page.write_text(updated, encoding="utf-8")
        changed += 1
print(f"Injected shared global navigation into {changed} HTML page(s).")
