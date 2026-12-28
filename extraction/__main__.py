"""Command line: python3 -m extraction [study ...]

Without options every paper is sent to the model, which needs API credentials
in the environment. Two options work without credentials:

  --export DIR               write the full prompts and the JSON schema to DIR
  --import DIR --label TEXT  check and save answers stored as DIR/<study>.json
"""
import argparse
import datetime
import json
import pathlib

from .grounding import ground
from .model import DEFAULT_MODEL, build_prompt, extract, prompt_id
from .papers import EXTRACTED, PAPERS, load_reference, read_pages
from .schema import Extraction


def parse_arguments(studies):
    parser = argparse.ArgumentParser(
        prog="python3 -m extraction",
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument("studies", nargs="*", metavar="study", help=", ".join(studies))
    parser.add_argument("--model", default=DEFAULT_MODEL)
    parser.add_argument("--export", type=pathlib.Path, metavar="DIR")
    parser.add_argument("--import", dest="answers", type=pathlib.Path, metavar="DIR")
    parser.add_argument("--label", help="how the imported answers were produced")
    args = parser.parse_args()
    unknown = [name for name in args.studies if name not in studies]
    if unknown:
        parser.error(f"unknown study {unknown[0]}; choose from {', '.join(studies)}")
    if args.answers and not args.label:
        parser.error("--import needs --label, so the output says how it was produced")
    return args


def export(folder, study, pages):
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"{study}.prompt.txt").write_text(build_prompt(pages), encoding="utf-8")
    schema = json.dumps(Extraction.model_json_schema(), indent=1)
    (folder / "schema.json").write_text(schema, encoding="utf-8")
    print(f"{study}: prompt written")


def save(study, accepted, rejected, produced_by, missing_at_first):
    EXTRACTED.mkdir(parents=True, exist_ok=True)
    result = {
        "study": study,
        "produced_by": produced_by,
        "date": datetime.date.today().isoformat(),
        "prompt_sha256": prompt_id(),
        "quotes_not_found_first_try": missing_at_first,
        **accepted,
        "rejected": rejected,
    }
    text = json.dumps(result, indent=1, ensure_ascii=False) + "\n"
    (EXTRACTED / f"{study}.json").write_text(text, encoding="utf-8")
    print(
        f"{study}: {len(accepted['passages'])} passages, {len(accepted['tests'])} tests, "
        f"{missing_at_first} quotes not found at first, {len(rejected)} rejected"
    )


def main():
    # Only the file names are used here; the reference claims never reach the model.
    studies = load_reference()["studies"]
    args = parse_arguments(studies)

    client = None
    if not args.export and not args.answers:
        import anthropic

        client = anthropic.Anthropic()

    for study in args.studies or studies:
        pages = read_pages(PAPERS / studies[study]["file"])
        if args.export:
            export(args.export, study, pages)
        elif args.answers:
            text = (args.answers / f"{study}.json").read_text(encoding="utf-8")
            accepted, rejected = ground(Extraction.model_validate_json(text), pages)
            save(study, accepted, rejected, args.label, len(rejected))
        else:
            save(study, *extract(client, args.model, pages))


if __name__ == "__main__":
    main()
