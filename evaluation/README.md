# Evaluation

`python3 -m evaluation` compares the extracted items with the reference in
`data/data.json` (31 passages, 8 tests). Details are written to `results.json`.

| Measure | Result |
|---|---|
| Reference passages found | 28 of 31 |
| ... same text in the paper | 22 |
| ... same text, but listed as a test | 2 |
| ... another sentence with the same point | 4 |
| Same H/O/C/E dimension, where paired with a passage | 22 of 26 |
| Reference tests found | 8 of 8 |
| Same verdict | 7 of 8 |
| Quotes that are not in the paper | 0 |
| Extracted passages without a partner | 15 of 41 |

Two quotes count as the same text if they share at least half of the shorter one.
The four "same point" pairs were judged by reading and are listed in
`same_point.json`.

## What the differences show

- **P3, the one different verdict.** The reference has lower parasite abundance in
  introduced minnow populations. The extraction also found that, among infected
  fish only, the two groups did not differ (Pettersen et al. 2016, abstract, p. 1). The
  answer depends on which fish are counted.
- **Added to the reference as notes.** This result, and the pooled Taskinen result
  (8.2 vs 3.7 parasite taxa per species, p. 3172), were first found by the
  extraction. The number of reference items was left at 31 and 8.
- **Missing from the extraction.** S-H2 and S-C1, both background. S-E3 is missing
  as a passage, but its result is there as test S3.

## Review against the papers

After the comparison, a separate Claude agent per paper checked the meaning of
all reference and extracted items. It found no wrong number, quote or page.
Summaries and notes in the reference that were too strong or incomplete were
corrected. The extracted files were left as the model wrote them, with these
known weak points:

- Pettersen, passage on lake altitude: the authors add that such factors probably
  do not bias the results (p. 10).
- Pettersen, abundance: the printed 0.35 cannot be reproduced from Table 1, which
  gives 0.58.
- Sheath, passage on microscopy: "parasite loss may be overestimated" is the
  model's inference.
- Taskinen, comparisons with the native range: they rest on literature reports and
  were not tested, so "support" for the Asian clam is debatable.

## Limits

- These figures measure agreement, not accuracy. The reference was drafted by the
  same model family, so both can share a mistake.
- The prompt was written after the papers had been read, so its categories fit
  these three papers.
- One run per paper; variation between runs was not measured.
