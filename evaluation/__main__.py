"""Command line: python3 -m evaluation

Compares data/extracted/ with evaluation/reference.json, prints a summary and writes the
details to evaluation/results.json. Needs no API credentials.
"""
import json
import pathlib

from extraction.papers import EXTRACTED, PAPERS, load_studies, read_pages, squash

from .matching import match_passages, match_tests

HERE = pathlib.Path(__file__).resolve().parent


def evaluate_study(study, reference, same_point):
    path = EXTRACTED / f"{study}.json"
    if not path.exists():
        raise SystemExit(f"{study} has not been extracted yet; run python3 -m extraction {study}")
    extracted = json.loads(path.read_text(encoding="utf-8"))
    pages = read_pages(PAPERS / reference["studies"][study]["file"])
    claims = [claim for claim in reference["claims"] if claim["study"] == study]
    tests = [test for test in reference["tests"] if test["study"] == study]

    passages, extra_passages = match_passages(
        claims, extracted, [squash(page) for page in pages], same_point)
    test_rows, extra_tests = match_tests(tests, extracted["tests"])
    return {
        "produced_by": extracted["produced_by"],
        "extracted_passages": len(extracted["passages"]),
        "quotes_not_found_first_try": extracted["quotes_not_found_first_try"],
        "passages": passages,
        "extra_passages": extra_passages,
        "tests": test_rows,
        "extra_tests": extra_tests,
    }


def summarise(studies):
    passages = [row for result in studies.values() for row in result["passages"]]
    tests = [row for result in studies.values() for row in result["tests"]]

    def count(level):
        return sum(row["match"] == level for row in passages)

    return {
        "reference_passages": len(passages),
        "found": len(passages) - count("missing"),
        "found_same_text": count("same text"),
        "found_in_tests": count("in tests"),
        "found_same_point": count("same point"),
        "paired_with_a_passage": sum(bool(row["extracted"]) for row in passages),
        "same_dimension": sum(row["same_dimension"] for row in passages),
        "extracted_passages": sum(r["extracted_passages"] for r in studies.values()),
        "extra_passages": sum(len(r["extra_passages"]) for r in studies.values()),
        "reference_tests": len(tests),
        "tests_found": sum(bool(row["extracted"]) for row in tests),
        "same_verdict": sum(row["agree"] for row in tests),
        "extra_tests": sum(len(r["extra_tests"]) for r in studies.values()),
        "quotes_not_found_first_try": sum(r["quotes_not_found_first_try"] for r in studies.values()),
    }


def print_report(studies, total):
    for study, result in studies.items():
        print(f"\n{study}")
        for row in result["passages"]:
            note = "  (other dimension)" if row["extracted"] and not row["same_dimension"] else ""
            print(f"  {row['id']:<5} {row['match']}{note}")
        for row in result["tests"]:
            verdicts = ", ".join(row["extracted"]) or "missing"
            print(f"  {row['id']:<5} {row['test']}: reference {row['reference']}, extracted {verdicts}")
        for row in result["extra_tests"]:
            print(f"  extra {row['test']}: {', '.join(row['extracted'])}")
    print()
    for name, value in total.items():
        print(f"{name.replace('_', ' '):<28}{value}")


def main():
    answer_key = json.loads((HERE / "reference.json").read_text(encoding="utf-8"))
    reference = {**load_studies(), **answer_key}
    same_point = json.loads((HERE / "same_point.json").read_text(encoding="utf-8"))["pairs"]
    studies = {s: evaluate_study(s, reference, same_point) for s in reference["studies"]}
    total = summarise(studies)
    report = json.dumps({"total": total, "studies": studies}, indent=1)
    (HERE / "results.json").write_text(report + "\n", encoding="utf-8")
    print_report(studies, total)


if __name__ == "__main__":
    main()
