#!/usr/bin/env python3
"""Inject one versioned AVP global navigation runtime into every published HTML page."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
CSS = '<link rel="stylesheet" href="avp-global-sidebar.css?v=20261220-feedback-nav-v5">\n<link rel="stylesheet" href="global-search.css?v=20261227-all-search-v1">'
JS = '<script defer src="avp-global-sidebar.js?v=20261220-feedback-nav-v5"></script>\n<script defer src="global-search.js?v=20261227-all-search-v1"></script>'
changed = 0

for page in ROOT.rglob("*.html"):
    if any(part.startswith(".") for part in page.relative_to(ROOT).parts):
        continue
    if page.name.lower() == "auth.html":
        continue
    source = page.read_text(encoding="utf-8")
    updated = source

    css_pattern = r'<link\b(?=[^>]*\bhref=["\'][^"\']*avp-global-sidebar\.css(?:\?[^"\']*)?["\'])[^>]*>'
    js_pattern = r'<script\b(?=[^>]*\bsrc=["\'][^"\']*avp-global-sidebar\.js(?:\?[^"\']*)?["\'])[^>]*>\s*</script>'

    if re.search(css_pattern, updated, flags=re.I):
        updated = re.sub(css_pattern, CSS, updated, count=1, flags=re.I)
    elif "</head>" in updated:
        updated = updated.replace("</head>", "  " + CSS + "\n</head>", 1)
    else:
        continue

    if re.search(js_pattern, updated, flags=re.I):
        updated = re.sub(js_pattern, JS, updated, count=1, flags=re.I)
    elif "</body>" in updated:
        updated = updated.replace("</body>", "  " + JS + "\n</body>", 1)
    else:
        updated += "\n" + JS + "\n"

    if updated != source:
        page.write_text(updated, encoding="utf-8")
        changed += 1

print(f"Normalized shared global navigation on {changed} HTML page(s).")
