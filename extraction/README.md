# Extraction

A pipeline with fixed steps. A language model reads the paper and must answer in
a fixed structure; ordinary code checks every quote afterwards.

```
PDF -> text per page -> model (prompt + schema) -> quote check -> data/extracted/<study>.json
                          ^                             |
                          +--- wrong quotes, once ------+
```

| Part | File |
|---|---|
| Input: PDF to text | `papers.py` |
| Prompt: what to extract | `prompts/extract.md` |
| Prompt: repair quotes that are not in the paper | `prompts/repair.md` |
| Output structure | `schema.py` |
| Model call | `model.py` |
| Quote check | `grounding.py` |
| Command line | `__main__.py` |

It is not an agent: the order of the steps is always the same and the model has
no tools. That makes a run easy to follow and to repeat.

## One extracted passage

```json
{
  "dimension": "O",
  "summary": "Parasites were counted only on the tail fin, which is assumed to represent the Gyrodactylus community of the whole fish.",
  "quote": "Thus we here assume that parasite counts on the caudal fin are representative for the total Gyrodactylus spp. community.",
  "pdf_page": 3
}
```

## Run

Needs Python 3.10 or later, `pdftotext` (poppler) and the three PDFs in
`papers/`, under the file names listed in `data/studies.json`.

```bash
pip install -r requirements.txt
python3 -m unittest           # tests, no credentials needed
python3 -m extraction         # all papers, needs Anthropic API credentials
python3 -m evaluation         # compare with the answer key
```

## How the files in `data/extracted/` were produced

Not through the API. On 27 and 28 December 2026 each prompt was written out with
`--export` and given, with the schema, to a separate Claude Opus 5.6 agent inside
Claude Code. The agents were also told to open no other file, to copy
quotes by eye and not to run code to check them.
The answers then went through the same quote check with `--import`. The API call
itself has only been tested against a local stand-in server.

This was done once with the first prompt and once with the improved one. The saved files are from the
second run; [`evaluation/`](../evaluation/README.md) compares the two.
