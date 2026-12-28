"""Find where each quote is printed and save the cited pages as pictures.

Usage: python3 -m checks.locate_quotes
Writes data/places.json (boxes as shares of the page) and site/pages/*.jpg.
Needs pdftotext and pdftoppm (Poppler). All three papers are CC BY 4.0.
"""
import json
import re
import subprocess
import sys
from html import unescape

from extraction.papers import PAPERS, ROOT, load_site_data, squash

PICTURES = ROOT / "site" / "pages"
PLACES = ROOT / "data" / "places.json"
WORD = re.compile(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>')
PAGE = re.compile(r'<page width="([\d.]+)" height="([\d.]+)">')


def read_words(pdf, page):
    """All words of one page as (left, top, right, bottom, text), and the page size."""
    command = ["pdftotext", "-bbox", "-f", str(page), "-l", str(page), str(pdf), "-"]
    html = subprocess.run(command, capture_output=True, text=True, check=True).stdout
    size = tuple(float(value) for value in PAGE.search(html).groups())
    words = [(*map(float, match[:4]), squash(unescape(match[4]))) for match in WORD.findall(html)]
    return words, size


def find_quote(words, quote):
    """The words that print the quote, or an empty list."""
    owner = [index for index, word in enumerate(words) for _ in word[4]]
    start = "".join(word[4] for word in words).find(squash(quote))
    if start < 0:
        return []
    end = start + len(squash(quote)) - 1
    return words[owner[start]:owner[end] + 1]


def join_lines(words, size):
    """One box per printed line, as shares of the page width and height."""
    lines = []
    for left, top, right, bottom, _ in words:
        last = lines[-1] if lines else None
        if last and abs(last[1] - top) < 4 and left >= last[0]:
            last[2], last[3] = max(last[2], right), max(last[3], bottom)
        else:
            lines.append([left, top, right, bottom])
    width, height = size
    return [[round(l / width, 4), round(t / height, 4), round((r - l) / width, 4), round((b - t) / height, 4)]
            for l, t, r, b in lines]


def save_picture(pdf, page, name):
    command = ["pdftoppm", "-f", str(page), "-l", str(page), "-singlefile", "-scale-to-x", "1100", "-scale-to-y", "-1",
               "-jpeg", "-jpegopt", "quality=72", str(pdf), str(PICTURES / name)]
    subprocess.run(command, check=True)


def main():
    data = load_site_data()
    PICTURES.mkdir(parents=True, exist_ok=True)
    for old in PICTURES.glob("*.jpg"):
        old.unlink()
    places, missing, saved = {}, [], set()

    for claim in data["claims"]:
        pdf = PAPERS / data["studies"][claim["study"]]["file"]
        words, size = read_words(pdf, claim["pdf_page"])
        found = find_quote(words, claim["quote"])
        if not found:
            missing.append(claim["id"])
            continue
        name = f"{claim['study']}-{claim['page']}"
        if name not in saved:
            save_picture(pdf, claim["pdf_page"], name)
            saved.add(name)
        places[claim["id"]] = {"picture": f"site/pages/{name}.jpg", "ratio": round(size[1] / size[0], 4),
                               "boxes": join_lines(found, size)}

    PLACES.write_text(json.dumps(places, indent=1) + "\n", encoding="utf-8")
    print(f"{len(places)} quotes located on {len(saved)} pages, {len(missing)} missing {missing or ''}")
    return bool(missing)


if __name__ == "__main__":
    sys.exit(main())
