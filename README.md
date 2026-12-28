# Do invaders leave their enemies behind?

**Website: https://4lirastegar.github.io/ecoaire-enemy-release/**

When people move a fish or a mussel to a new lake, many of its parasites may stay
behind. The **enemy release hypothesis** says this is one reason why newcomers do
so well. Three freshwater studies tested it, and they did not agree.

This project asks why. The short answer: they did not ask the same question.

![Start of the website: a fish jumps into a new lake and its parasites fall behind](screenshots/start.jpg)

## What the comparison shows

**Fewer parasites than whom?** Pettersen et al. compare introduced minnows in
Norway with minnows in their native waters. Taskinen et al. compare invasive
mussels and clams with the native ones living beside them. The first asks whether
the newcomers left something behind. The second asks whether they are better off
than their neighbours. A newcomer can do one without the other.

**Which parasites?** Sheath et al. make both comparisons, for seven fishes in
England and Wales. Only 8.5 % of the parasite species known from home were still
there, which looks like a clear release. But the fish had picked up new parasites.
Counting old and new together, the data are too few to say whether they had fewer
than at home, or fewer than the local fish.

**Counted how?** Even one study can give several answers. In Pettersen et al. both
groups of minnows carry an estimated four parasite species, so there is no release. Count the
parasites on each fish, and the newcomers have fewer: 0.35 against 0.64. Look only
at infected fish, and that difference is gone.

The first two are differences in **meaning**: the question itself changes. The
third is a difference in **measurement**: the question stays, and only the way of
checking it changes.

## The three studies

| | Pettersen et al. 2016 | Sheath et al. 2015 | Taskinen et al. 2020 |
|---|---|---|---|
| **Hypothesis** | Newcomers lose enemies and have more energy to grow and breed | Losing parasites helps newcomers settle and spread | Newcomers suffer less from parasites than natives |
| **Operationalisation** | Minnows in new and in native waters: parasite species, infected fish, parasites per fish | Seven fishes against their own species at home and against local fish: parasite species | Invasive against native mussels and clams in the same water: kinds of parasite, and how common each is |
| **Context** | Norway, 43 populations, 1278 fish | England and Wales, mostly still lowland waters, few populations | Eight waters, one in Estonia and seven in Poland |
| **Evidence** | 4 and 4 parasite species; fewer parasites per fish | 8.5 % of the home parasites still present; no clear difference in total | 2.1 kinds of parasite against 4.8 in natives |
| **Release?** | Depends on what is counted | Yes for the old parasites, unclear for all | Yes |

This is a summary. [`data/data.json`](data/data.json) has the full set: 31 passages,
each with a quote and a page, and the 8 tests built on them. The verdicts are this project's reading
of the reported numbers, not always the authors' own conclusion.

## Using the website

**Compare** puts the three studies in one table. Choose any box to see where it
comes from: the passage is marked on the page of the paper.

| | |
|---|---|
| ![The three studies in one table](screenshots/compare.jpg) | ![A passage marked on the page of the paper](screenshots/source.jpg) |

**Why they differ** lets you switch between studies and between ways of counting,
and see the answer change.

![The same study, counted in another way, gives another answer](screenshots/why.jpg)

**Ask** lets you build your own question. The studies that tested it answer yes, no or
unclear.

## Methodology

**Choosing the papers.** The hypothesis comes from the
[Hi Knowledge](https://v2020.hi-knowledge.org/invasion-biology/) network. The three
papers are open access, so every passage can be shown and checked. They were chosen
because they test the same idea in different ways: against home, against the
neighbours, and both.

**Extracting.** A language model reads each paper and must answer in a fixed
structure: hypothesis, operationalisation, context, evidence, and every test with
its result. Each answer needs an exact quote. Ordinary code then looks for that
quote in the paper. If it is not there, the model gets one more try, and after that
the answer is rejected.

```mermaid
flowchart LR
    A[Paper] --> B[Extract]
    B --> C{Quote in the paper?}
    C -- no, try once more --> B
    C -- yes --> D[Evaluate]
    D ~~~ E[ ]
    style E fill:none,stroke:none
```

**Evaluating.** The website does not show this output directly. It shows a second
set of notes, made in a separate reading of the papers (the "reference" in the
code). Comparing the two tells how
much the extraction finds:

| Compared with the notes on the website | |
|---|---|
| Passages found | **28 of 31** |
| Tests found | **8 of 8** |
| Same verdict | **7 of 8** |
| Quotes that are not in the paper | **0** |

**Comparing with experts.** Hi Knowledge gives one label per study. It lists
Pettersen et al. as undecided and Sheath et al. as supporting. Taskinen et al. is
not listed, because the last search for studies was in 2016. The labels broadly fit
what is found here, but one label cannot show that the answer changes inside a study.

**Limits.** A language model also drafted the notes, so the numbers above show
agreement, not accuracy. Three papers cannot say whether the hypothesis is true,
only why these three disagree. One number is uncertain too: the 0.35 parasites per
fish printed in Pettersen et al. does not follow from their own Table 1, which
gives 0.58.

More: [how the extraction works](extraction/README.md) ·
[evaluation in detail](evaluation/README.md)

## Running it

The website is plain HTML, CSS and JavaScript, without a build step:

```bash
python3 -m http.server     # then open http://localhost:8000
```

The rest needs Python 3.10 or later. The commands after `unittest` also need
Poppler and the three PDFs in `papers/`, under the file names listed in
`data/data.json`.

```bash
pip install -r requirements.txt
python3 -m unittest               # test the code and the website data
python3 -m checks.verify_quotes   # check the quotes against the PDFs
python3 -m checks.locate_quotes   # find each quote on its page, for the website
python3 -m evaluation             # compare extraction and notes
python3 -m extraction             # extract again, needs Anthropic API credentials
```

| Folder | Content |
|---|---|
| `index.html`, `site/` | the website: one file per section, texts, drawings, page pictures |
| `data/` | the notes (`data.json`), the place of each quote, the extracted output |
| `extraction/` | prompts, output structure, model call, quote check |
| `evaluation/` | comparison of the two, results |
| `checks/`, `tests/` | checks against the papers, tests of the code |

## Use of AI

I made this with Claude (Anthropic). Claude suggested the hypothesis and the papers,
drafted the notes, ran the extraction,
checked both against the papers, and wrote the code, the texts, including this
README, and the drawings. The extraction was run inside Claude Code, not yet
through the API ([details](extraction/README.md)).

I collected the papers, set the direction of the website, reviewed it in several
rounds and asked for changes, including a new design.

## Papers

All three are open access under CC BY 4.0. The website shows the pages that are
quoted; the yellow marks were added. The publisher's site was not available when
the papers were collected, so the PDFs come from the open copies linked here.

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
