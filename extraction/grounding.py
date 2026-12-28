"""Check that every quote really is in the paper."""
from .papers import squash


def ground(extraction, pages):
    """Split the items of an Extraction into accepted and rejected ones.

    An item is accepted if its quote occurs in the PDF text. If it occurs on
    another page than the model said, the page number is corrected and the
    model's number is kept as "model_said_page".
    """
    page_texts = [squash(page) for page in pages]
    accepted, rejected = {"passages": [], "tests": []}, []

    for kind in accepted:
        for item in getattr(extraction, kind):
            row = item.model_dump()
            quote = squash(item.quote)
            found = [n for n, text in enumerate(page_texts, 1) if quote and quote in text]
            if not found:
                rejected.append({"kind": kind, **row})
                continue
            if row["pdf_page"] not in found:
                row["model_said_page"] = row["pdf_page"]
                row["pdf_page"] = found[0]
            accepted[kind].append(row)

    return accepted, rejected
