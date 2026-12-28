"""Check that every quote in data/data.json is on the PDF page it cites.

Usage: python3 -m checks.verify_quotes
Only letters and digits are compared, so line breaks, hyphenation and symbols
such as "<" or "±" are not checked.
"""
import sys

from extraction.papers import PAPERS, load_reference, read_pages, squash


def main():
    data = load_reference()
    pages = {
        study: [squash(page) for page in read_pages(PAPERS / meta["file"])]
        for study, meta in data["studies"].items()
    }
    problems = []

    for claim in data["claims"]:
        texts = pages[claim["study"]]
        found = [n for n, text in enumerate(texts, 1) if squash(claim["quote"]) in text]
        if claim["pdf_page"] not in found:
            problems.append(f"{claim['id']}: cited page {claim['pdf_page']}, found on {found or 'no page'}")

    known = {claim["id"] for claim in data["claims"]}
    for item in data["tests"] + data["differences"]:
        problems += [f"unknown claim {ref}" for ref in item["claims"] if ref not in known]

    for problem in problems:
        print("FAIL", problem)
    print(f"{len(data['claims'])} quotes checked, {len(problems)} problems")
    return bool(problems)


if __name__ == "__main__":
    sys.exit(main())
