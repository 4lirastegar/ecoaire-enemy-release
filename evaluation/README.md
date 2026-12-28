# Evaluation

`python3 -m evaluation` compares the extracted items with the answer key in
`reference.json`, called the reference below: 31 passages and 8 tests, drafted by
Claude in a separate reading of the papers. The website does not use it. Details are written to `results.json`.

Both runs used the same model; only the prompt changed. The files in
`data/extracted/` are from the second run.

| Measure | First prompt | Second prompt |
|---|---|---|
| Reference passages found | 28 of 31 | **29 of 31** |
| ... same text in the paper | 22 | 21 |
| ... same text, but listed as a test | 2 | 0 |
| ... another sentence with the same point | 4 | 8 |
| Same H/O/C/E dimension, where paired with a passage | 22 of 26 | **29 of 29** |
| Reference tests found | 8 of 8 | **8 of 8** |
| Same verdict | 7 of 8 | **8 of 8** |
| Quotes that are not in the paper | 0 | **0** |
| Extracted passages without a partner | 15 of 41 | 15 of 44 |

Two quotes count as the same text if they share at least half of the shorter one.
The "same point" pairs were judged by reading and are listed in `same_point.json`.

## What changed between the runs

The first prompt asked for "8 to 14 passages a reader needs". The second lists what
is needed in each dimension, for example the kind of habitat and one outcome for
every test, and what to leave out. Two rules on tests were added:

- A test repeated on a part of the data goes into a note. The first run made it a
  second test with another verdict, which caused the one disagreement (P3: among
  infected fish only, the two groups of minnows did not differ).
- Only comparisons made with the paper's own data set count. The first run also
  listed two remarks in Taskinen et al. that rest on reports from the literature.

## What the differences show

- **Still missing.** P-H2, that fewer parasites leave more energy for growth, and
  P-E4, that the authors call the hypothesis imprecise. Both were added to the website
  in the review and are marked there.
- **Passages without a partner.** None is wrong: Claude read each of the 15 in its
  context. They are further detail, such as the frozen samples from one lake, or the
  authors' overall conclusion, which the reference does not list for Pettersen et al.
  and Taskinen et al.
- **Added to the reference as notes.** The result for infected fish only (Pettersen
  et al. 2016, abstract, p. 1) and the pooled Taskinen result (8.2 vs 3.7 parasite
  taxa per species, p. 3172) were first found by the extraction. The number of
  reference items was left at 31 and 8.

## Review against the papers

After the first run, a separate Claude agent per paper checked the meaning of all
reference items and of that run's output. It found no wrong number, quote or page.
Summaries and notes in the reference that were too strong or incomplete were
corrected. One number in Pettersen et al. stays uncertain: the printed 0.35 parasites
per fish cannot be reproduced from Table 1, which gives 0.58.

## Limits

- These figures measure agreement, not accuracy. The reference was drafted by the
  same model family, so both can share a mistake.
- The second prompt was improved after looking at what the first run had missed. It
  names no paper and no answer, but the better score is measured on the same three
  papers, so it is probably too optimistic for a new paper.
- One run per paper; variation between runs was not measured.
