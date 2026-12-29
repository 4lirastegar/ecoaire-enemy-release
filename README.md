# Do invaders leave their enemies behind?

**Website: https://4lirastegar.github.io/ecoaire-enemy-release/**

When people move a fish or a mussel to a new lake, many of its parasites may stay
behind. The **enemy release hypothesis** says this is one reason why newcomers do
so well. Researchers define it as: "A reduced pressure by enemies in the non-native
range contributes to invasion success" ([Heger et al. 2024](https://doi.org/10.3897/rio.10.e107393)).
Three freshwater studies tested it, and they did not agree.

This project asks why. The short answer: they did not ask the same question.

![Start of the website: a fish jumps into a new lake and its parasites fall behind](screenshots/start.jpg)

## One group of fish, three answers

Start with the minnows of Pettersen et al., who studied native and introduced
populations in Norway. Do the newcomers have fewer parasites?

- Count the parasite **species**: no. Both groups carry an estimated four.
- Count the parasites on **each fish**: yes, 0.35 against 0.64, though the 0.35 is
  uncertain (see [Limits](#methodology)).
- Look at **infected fish only**: no difference again.

The question never changed, only the way of counting. This is a difference in
**measurement**.

Between the studies, the question itself changes. That is a difference in
**meaning**, and it happens in two ways:

- **Which parasites count?** Sheath et al. looked at seven fishes brought to England
  and Wales. Only 8.5 % of the parasite species known from home were still there,
  which looks like a clear release. But the fish had also picked up new parasites.
  With old and new together, the data are too few to say whether they carry fewer
  than at home, or fewer than the local fish.
- **Fewer than whom?** Pettersen et al. compare newcomers with their own species in
  native waters. Taskinen et al. compare invasive mussels and clams with the native
  ones living beside them, and find 2.1 kinds of parasite against 4.8. Leaving
  something behind and being better off than the neighbours are not the same thing.

## All three in one table

| | Pettersen et al. 2016 | Sheath et al. 2015 | Taskinen et al. 2020 |
|---|---|---|---|
| **Hypothesis** | Newcomers lose enemies and have more energy to grow and breed | Losing parasites helps newcomers settle and spread | Newcomers suffer less from parasites than natives |
| **Operationalisation** | Minnows in new and in native waters: parasite species, infected fish, parasites per fish | Seven fishes against their own species at home and against local fish: parasite species | Invasive against native mussels and clams in the same water: kinds of parasite, and how common each is |
| **Context** | Norway, 43 populations, 1278 fish | England and Wales, mostly still lowland waters, few populations | Eight waters, one in Estonia and seven in Poland |
| **Evidence** | 4 and 4 parasite species; fewer parasites per fish | 8.5 % of the home parasites still present; no clear difference in total | 2.1 kinds of parasite against 4.8 in natives |
| **Our verdict: fewer enemies?** | Depends on what is counted | Yes for the old parasites, unclear for all | Yes |

Behind these boxes are 46 passages, each with a quote and a page, and 8 tests built
on them. A language model extracted 44 of the passages, and a review added the 2 it
had missed. All of them are in [`data/data.json`](data/data.json). "Our verdict" is how
this project reads the reported numbers. The authors sometimes conclude otherwise.

## A tour of the website

**Compare** is the table above, but every box opens its source: the passage, marked
on the page of the paper. Each passage has its own link and opens the paper at that
page.

| | |
|---|---|
| ![The three studies in one table](screenshots/compare.jpg) | ![A passage marked on the page of the paper](screenshots/source.jpg) |

**Why they differ** lets you switch between studies and between ways of counting,
and see the answer change. It also shows what differs in context: the animals, the
waters and the amount of data.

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
    C -- yes --> D[Review]
    D --> F[Website]
    C -- yes --> G[Compare with the answer key]
    F ~~~ E[ ]
    style E fill:none,stroke:none
```

**Reviewing.** The website shows everything that was extracted.
[`review/review.json`](review/review.json) adds what the extraction does not give:
two missing passages, remarks on doubtful numbers, the differences between the
studies, and the short plain texts. Tests check that the numbers in those texts
come from the passages behind them.

**Evaluating.** To see what the extraction misses, it is compared with an answer key
from a separate reading of the papers. It found 29 of 31 passages and all 8 tests,
with the same verdicts and no invented quote ([details](evaluation/README.md)).

**Comparing with experts.** Hi Knowledge gives one label per study. It lists
Pettersen et al. as undecided and Sheath et al. as supporting. Taskinen et al. is
not listed, because the last search for studies was in 2016. The labels broadly fit
what is found here, but one label cannot show that the answer changes inside a study.

**Limits.** A language model also drafted the answer key, so these scores show
agreement, not accuracy. The prompt was improved on these three papers, so a new
paper may score lower. Three papers cannot say whether the hypothesis is true,
only why these three disagree. One number is uncertain too: the 0.35 parasites per
fish printed in Pettersen et al. does not follow from their own Table 1, which
gives 0.58.

More: [how the extraction works](extraction/README.md)

## Run it yourself

The website is plain HTML, CSS and JavaScript, without a build step:

```bash
python3 -m http.server     # then open http://localhost:8000
```

The rest needs Python 3.10 or later. The checks, the evaluation and the extraction
also need Poppler, to read the PDFs in `papers/`.

```bash
pip install -r requirements.txt
python3 -m unittest               # test the code and the website data
python3 -m checks.verify_quotes   # check the quotes against the PDFs
python3 -m checks.locate_quotes   # find each quote on its page, for the website
python3 -m evaluation             # compare the extraction with the answer key
python3 -m extraction             # extract again, needs Anthropic API credentials
python3 -m review                 # build the website data from the extraction
```

| Folder | Content |
|---|---|
| `index.html`, `site/` | the website: one file per section, texts, drawings, page pictures |
| `papers/` | the three papers, unchanged |
| `data/` | the extracted output, the website data built from it (`data.json`), the place of each quote |
| `extraction/` | prompts, output structure, model call, quote check |
| `review/` | what was added to the extraction: plain texts, missing passages, remarks, differences |
| `evaluation/` | the answer key, the comparison, results |
| `checks/`, `tests/` | checks against the papers, tests of the code |

## Use of AI

This project was made with Claude (Anthropic), working in Claude Code.

| | Claude | Me |
|---|---|---|
| **Hypothesis and papers** | suggested them | accepted them and collected the PDFs |
| **Extraction** | wrote the prompts, ran the extraction, reviewed it, drafted the answer key | checked the eight main results against the papers, had the website built from the extraction |
| **Website** | wrote the code and texts, made the drawings | picked the design from several drafts, asked for changes over several rounds |
| **This README** | wrote it | asked for changes |

I checked the main passage behind each of the eight tests against the papers myself.
The other 38 passages were checked by code and by Claude only; `data.json` marks
which is which. The extraction has not been run through the API yet
([details](extraction/README.md)).

## Papers

All three are open access under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
so copies are kept in [`papers/`](papers). The website shows the pages that are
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

The definition of the hypothesis comes from: Heger T, Jeschke JM, Bernard-Verdier M,
Musseau CL, Mietchen D (2024) Hypothesis Description: Enemy Release Hypothesis.
Research Ideas and Outcomes 10: e107393.
[doi:10.3897/rio.10.e107393](https://doi.org/10.3897/rio.10.e107393)

## Licence

The code, texts and drawings are under the [MIT licence](LICENSE). Three things keep
their own licence:

- the papers in `papers/`, their pages in `site/pages/` and the quotes: CC BY 4.0, by
  the authors listed above
- the fonts Figtree and Young Serif: SIL Open Font License, in `site/fonts/`
