"""Find the papers and read their text."""
import json
import pathlib
import subprocess
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAPERS = ROOT / "papers"
EXTRACTED = ROOT / "data" / "extracted"


def load_reference():
    """Return the reference data that the website also uses."""
    return json.loads((ROOT / "data" / "data.json").read_text(encoding="utf-8"))


def read_pages(pdf):
    """Return the text of a PDF as a list with one string per page."""
    command = ["pdftotext", str(pdf), "-"]
    result = subprocess.run(command, capture_output=True, text=True, check=True)
    return result.stdout.rstrip("\f").split("\f")


def squash(text):
    """Keep letters and digits only, so line breaks and hyphens do not matter."""
    text = unicodedata.normalize("NFKC", text).lower()
    return "".join(ch for ch in text if ch.isalnum())
