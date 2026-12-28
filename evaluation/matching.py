"""Decide which extracted items correspond to which reference items."""
from extraction.papers import squash


def locate(quote, page, page_texts):
    """Return (page, start, end) of a quote in the squashed page text, or None."""
    quote = squash(quote)
    start = page_texts[page - 1].find(quote)
    return None if start < 0 else (page, start, start + len(quote))


def overlaps(a, b):
    """True if two located quotes share at least half of the shorter one."""
    if not a or not b or a[0] != b[0]:
        return False
    shared = min(a[2], b[2]) - max(a[1], b[1])
    return shared >= 0.5 * min(a[2] - a[1], b[2] - b[1])


def match_passages(claims, extracted, page_texts, same_point):
    """Find a partner for every reference claim.

    Levels: "same text" (quotes overlap), "in tests" (overlaps with the quote of
    an extracted test), "same point" (another sentence, paired by reading; see
    same_point.json) and "missing".
    """
    passages = extracted["passages"]
    passage_spans = [locate(p["quote"], p["pdf_page"], page_texts) for p in passages]
    test_spans = [locate(t["quote"], t["pdf_page"], page_texts) for t in extracted["tests"]]

    rows = []
    for claim in claims:
        span = locate(claim["quote"], claim["pdf_page"], page_texts)
        partners = [i for i, other in enumerate(passage_spans) if overlaps(span, other)]
        if partners:
            level = "same text"
        elif any(overlaps(span, other) for other in test_spans):
            level = "in tests"
        elif claim["id"] in same_point:
            level, partners = "same point", same_point[claim["id"]]
        else:
            level = "missing"
        same_dimension = any(passages[i]["dimension"] == claim["dimension"] for i in partners)
        rows.append({"id": claim["id"], "match": level, "extracted": partners,
                     "same_dimension": same_dimension})

    used = {i for row in rows for i in row["extracted"]}
    extra = [i for i in range(len(passages)) if i not in used]
    return rows, extra


def match_tests(reference, extracted):
    """Pair tests on (comparison, release, measure) and compare the verdicts.

    If several extracted tests share one key, all must have the reference verdict.
    """
    found = {}
    for test in extracted:
        key = (test["comparison"], test["release"], test["measure"])
        found.setdefault(key, []).append(test["verdict"])

    rows = []
    for test in reference:
        key = (test["comparison"], test["concept"], test["measure"])
        verdicts = found.pop(key, [])
        rows.append({"id": test["id"], "test": " / ".join(key), "reference": test["verdict"],
                     "extracted": verdicts, "agree": set(verdicts) == {test["verdict"]}})
    extra = [{"test": " / ".join(key), "extracted": verdicts} for key, verdicts in found.items()]
    return rows, extra
