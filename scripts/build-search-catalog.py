#!/usr/bin/env python3
"""Generate a focused catalogue of downloadable files for global site search.

The catalogue is rebuilt on every GitHub Pages deployment so newly added
workbooks and documents are searchable without manually editing JSON.
"""
from pathlib import Path
import json
import re
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "search-files.json"

ALLOWED_EXTENSIONS = {
    ".xlsx", ".xlsm", ".xls", ".xlsb", ".csv", ".tsv",
    ".pdf", ".docx", ".doc", ".pptx", ".ppt",
    ".zip", ".7z", ".rar", ".txt"
}
IGNORED_DIRS = {
    ".git", ".github", "node_modules", "__pycache__", ".pytest_cache",
    ".vscode", "scripts", "assets", "images", "icons"
}

def humanize(value: str) -> str:
    value = re.sub(r"([a-z])([A-Z])", r"\1 \2", value)
    value = re.sub(r"[_-]+", " ", value)
    return re.sub(r"\s+", " ", value).strip()

def main() -> None:
    rows = []
    for path in ROOT.rglob("*"):
        if not path.is_file() or path.suffix.lower() not in ALLOWED_EXTENSIONS:
            continue
        relative = path.relative_to(ROOT)
        if any(part in IGNORED_DIRS or part.startswith(".") for part in relative.parts):
            continue
        rel = relative.as_posix()
        parent = relative.parent.as_posix()
        folder = "" if parent == "." else humanize(parent.replace("/", " · "))
        title = humanize(path.stem)
        ext = path.suffix.lower().lstrip(".")
        description = "Tệp " + ext.upper()
        if folder:
            description += " · " + folder
        rows.append({
            "title": title,
            "description": description,
            "url": "/LearnExcelwithme/" + quote(rel, safe="/"),
            "type": "Tệp tải về",
            "keywords": " ".join([title, folder, ext, path.name])
        })
    rows.sort(key=lambda row: (row["title"].casefold(), row["url"]))
    OUTPUT.write_text(
        json.dumps({"version": 1, "files": rows}, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8"
    )
    print("Generated search-files.json with " + str(len(rows)) + " downloadable file(s).")

if __name__ == "__main__":
    main()
