"""Command line: python3 -m review

Builds data/data.json, which the website reads, from data/extracted/. Every
extracted passage is kept as it is. review.json adds what the extraction does not
give: plain-language summaries, missing passages, remarks on the tests and the
differences between studies.
"""
import json
import pathlib

from extraction.papers import EXTRACTED, ROOT, load_studies

HERE = pathlib.Path(__file__).resolve().parent
OUTPUT = ROOT / "data" / "data.json"


def build_claims(extracted, review, studies):
    """All extracted passages, followed by the ones added in the review."""
    found = [
        {"id": f"{study[:-4]}-{number}", "study": study, "source": "extraction", **passage}
        for study, result in extracted.items()
        for number, passage in enumerate(result["passages"], 1)
    ]
    added = [{**passage, "source": "added in review"} for passage in review["added"]]
    checked = set(review["checked_by_a_person"])
    return [
        {**claim,
         "page": claim["pdf_page"] + studies[claim["study"]]["page_offset"],
         "checked_by_a_person": claim["id"] in checked}
        for claim in found + added
    ]


def build_tests(extracted, review):
    """The extracted tests, with an id, their passages, a remark and a plain text."""
    tests = []
    for entry in review["tests"]:
        matches = [
            test for test in extracted[entry["study"]]["tests"]
            if [test["comparison"], test["release"], test["measure"]] == entry["key"]
        ]
        if len(matches) != 1:
            raise SystemExit(f"{entry['id']}: {len(matches)} extracted tests fit, expected 1")
        test = {name: value for name, value in matches[0].items() if name not in ("quote", "pdf_page")}
        tests.append({"id": entry["id"], "study": entry["study"], **test,
                      "claims": entry["claims"], "caveat": entry.get("caveat", ""),
                      "plain": entry["plain"]})
    return tests


def build():
    meta = load_studies()
    review = json.loads((HERE / "review.json").read_text(encoding="utf-8"))
    extracted = {
        study: json.loads((EXTRACTED / f"{study}.json").read_text(encoding="utf-8"))
        for study in meta["studies"]
    }
    return {
        **meta,
        "summaries": review["summaries"],
        "claims": build_claims(extracted, review, meta["studies"]),
        "tests": build_tests(extracted, review),
        "differences": review["differences"],
    }


def main():
    data = build()
    OUTPUT.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    added = sum(claim["source"] != "extraction" for claim in data["claims"])
    print(f"{len(data['claims'])} passages ({added} added in review), {len(data['tests'])} tests")


if __name__ == "__main__":
    main()
