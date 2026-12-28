# One hypothesis, three answers

Introduced species are said to succeed because they leave their natural enemies
behind. This is the **enemy release hypothesis**. Three freshwater studies tested
it and did not agree. This project shows why: they did not ask the same question.

| Study | Compared with | What was counted | Result |
|---|---|---|---|
| [Pettersen et al. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4730603/), minnows | the same species at home | parasite species | no release |
| | | share of infected fish | unclear |
| | | parasites per fish | release, but not among infected fish only |
| [Sheath et al. 2015](https://eprints.bournemouth.ac.uk/22885/), seven fishes | the same species at home | original parasite species still present | release |
| | the same species at home | all parasite species | unclear |
| | native neighbours | all parasite species | unclear |
| [Taskinen et al. 2020](https://dspace.emu.ee/items/766470c3-755f-4c98-ab39-8c7b76f5aa6e), mussels and clams | native neighbours | parasite species and groups | release |
| | | summed share of infected hosts | release, just significant |

The results are this project's reading of the reported numbers, not always the
authors' own conclusion.

## The website

| | |
|---|---|
| ![Start of the page: a fish jumps into a new lake and its parasites fall behind](screenshots/start.jpg) | ![The three studies in one table](screenshots/compare.jpg) |
| ![The same study counted in another way gives another answer](screenshots/why.jpg) | ![A passage marked on the page of the paper](screenshots/source.jpg) |

1. **Compare:** what each study expected, compared, sampled and found. Choose any
   box to see the passage, marked on the page of the paper.
2. **Why they differ:** differences in meaning (fewer parasites than whom?), apart
   from differences in measurement (what was counted?). Switch between studies and
   ways of counting to see the answer change.
3. **Ask:** build a question and see which study answers yes, no or unclear.

It is plain HTML, CSS and JavaScript, without a build step. To open it locally, run
`python3 -m http.server` here and go to `http://localhost:8000`.

## Methodology

```mermaid
flowchart LR
    A[Paper] --> B[1. Extract]
    B --> C{2. Quote in the paper?}
    C -- no, try once more --> B
    C -- yes --> D[3. Fixed output]
    D --> E[4. Evaluate]
```

### 1. Extract

The PDF is turned into text, page by page. A language model reads it with
[one prompt](extraction/prompts/extract.md) and looks for four things:

| | | Question |
|---|---|---|
| **H** | Hypothesis | What do the authors think the hypothesis claims? |
| **O** | Operationalisation | What do they compare and measure? |
| **C** | Context | Which conditions matter? |
| **E** | Evidence | What did they find? |

It also lists every test of the hypothesis, with a verdict: support, contradict
or neutral.

### 2. Repeat

Ordinary code searches for every quote in the paper. If a quote is not there, it
goes back to the model once with [a second prompt](extraction/prompts/repair.md).
If it is still wrong, it is rejected. Wrong page numbers are corrected.

### 3. Fixed output

The model has to answer in [a fixed structure](extraction/schema.py):

```json
{
  "dimension": "O",
  "summary": "Parasites are counted only on the caudal fin, which is assumed to represent the whole Gyrodactylus community of the fish.",
  "quote": "Thus we here assume that parasite counts on the caudal fin are representative for the total Gyrodactylus spp. community.",
  "pdf_page": 3
}
```

### 4. Evaluate

The website shows the reference, not the raw output. The two are compared: the
reference has 31 passages and 8 tests.

| | |
|---|---|
| Reference passages found | **28 of 31** |
| Reference tests found | **8 of 8** |
| Same verdict | **7 of 8** |
| Quotes that are not in the paper | **0** |

This is agreement, not accuracy: the reference was also drafted with a language
model. [Method, differences and limits](evaluation/README.md)

## Comparison with Hi Knowledge

[Hi Knowledge](https://v2020.hi-knowledge.org/invasion-biology/) also separates
the two comparisons: aliens at home and abroad (HAI), and aliens and natives
(ANI). Its [list of studies](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Enemy_release.xlsx)
gives one label per study and sub-hypothesis.

| Study | Hi Knowledge | This project |
|---|---|---|
| Pettersen et al. 2016 | HAI, undecided | the answer changes with the measure |
| Sheath et al. 2015 | HAI, supported | supported for original parasites, unclear for all parasites |
| Taskinen et al. 2020 | not listed; its last search was in 2016 | supported, compared with neighbours |

## Run it

Needs Python 3.10 or later, `pdftotext` and `pdftoppm` (Poppler), and the
three PDFs in `papers/` ([where to get them](#papers)), under the file names
listed in `data/data.json`.

```bash
pip install -r requirements.txt
python3 -m unittest               # test the code
python3 -m checks.verify_quotes   # check the reference quotes against the PDFs
python3 -m checks.locate_quotes   # find each quote on its page, for the website
python3 -m evaluation             # compare output and reference
python3 -m extraction             # extract again, needs Anthropic API credentials
```

## Folders

| Folder | Content |
|---|---|
| `index.html`, `site/` | the website: one file per section in `sections/`, texts in `content.js`, drawings in `drawings.js`, page pictures in `pages/` |
| `extraction/` | prompts, output structure, model call, quote check |
| `evaluation/` | comparison with the reference, results |
| `data/` | reference (`data.json`), position of each quote (`places.json`), extracted output (`extracted/`) |
| `checks/` | checks of the reference against the papers, search for the quotes on the pages |
| `tests/` | tests of the code and of the website data, also run on GitHub |

## Use of AI

Claude (Anthropic) drafted the reference, ran the extraction, reviewed both
against the papers, and wrote the code, the website texts and the drawings. The
extraction was run by separate agents in Claude Code with the prompt above, not
yet through the API
([details](extraction/README.md)).

## Papers

All three are open access under CC BY 4.0. The website shows the pages that are
quoted; the yellow marks were added.

The publisher's site returned an error (503) when the papers were collected in
December 2026. The PDFs were therefore downloaded from the open copies linked
here: PubMed Central, Bournemouth University and the Estonian University of Life
Sciences. The DOIs identify the published versions.

- Pettersen RA, Østbye K, Holmen J, Vøllestad LA, Mo TA (2016) *Gyrodactylus* spp.
  diversity in native and introduced minnow (*Phoxinus phoxinus*) populations: no
  support for "the enemy release" hypothesis. Parasites & Vectors 9:51.
  [Open copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC4730603/) · [doi:10.1186/s13071-016-1306-y](https://doi.org/10.1186/s13071-016-1306-y)
- Sheath DJ, Williams CF, Reading AJ, Britton JR (2015) Parasites of non-native
  freshwater fishes introduced into England and Wales suggest enemy release and
  parasite acquisition. Biological Invasions 17:2235–2246.
  [Open copy](https://eprints.bournemouth.ac.uk/22885/) · [doi:10.1007/s10530-015-0857-8](https://doi.org/10.1007/s10530-015-0857-8)
- Taskinen J, Urbańska M, Ercoli F, Andrzejewski W, Ożgo M, Deng B, Choo JM,
  Riccardi N (2020) Parasites in sympatric populations of native and invasive
  freshwater bivalves. Hydrobiologia 848:3167–3178.
  [Open copy](https://dspace.emu.ee/items/766470c3-755f-4c98-ab39-8c7b76f5aa6e) · [doi:10.1007/s10750-020-04284-0](https://doi.org/10.1007/s10750-020-04284-0)
