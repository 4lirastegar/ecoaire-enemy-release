// Plain-language texts. Facts, quotes and page numbers come from data/data.json.

export const VERDICT = { support: "Yes", contradict: "No", neutral: "Unclear" };

export const MEASURES = {
  kinds: { label: "kinds of parasite", tests: ["P1", "S2", "S3", "T1"] },
  original: { label: "original parasites", tests: ["S1"] },
  infected: { label: "infected animals", tests: ["P2", "T2"] },
  load: { label: "parasites per animal", tests: ["P3"] },
};

export const COMPARISONS = {
  home: { label: "those back home", short: "than those back home" },
  neighbours: { label: "the locals", short: "than the locals" },
};

export const NOT_TESTED = {
  "original neighbours": { title: "Does not apply", text: "This only makes sense against home: the locals never had the newcomers’ original parasites." },
  "load neighbours": { title: "Not tested", text: "None of the three studies counted parasites per animal in newcomers and locals." },
};

// rows: the two numbers that are compared. Tests with too few data have none.
export const TESTS = {
  P1: {
    text: "Both groups of minnows carried the same number of parasite species: four.",
    unit: "",
    rows: [["In native waters", 4], ["Newcomers", 4]],
    note: "Predicted number of parasite species",
  },
  P2: {
    text: "The paper reports no difference in how many fish were infected. But its printed statistics do not fit together, so this stays open.",
    unit: " %",
    rows: [["In native waters", 26], ["Newcomers", 17]],
    note: "Infected fish, counted from Table 1 of the paper",
  },
  P3: {
    text: "The average newcomer carried fewer parasites. But among infected fish only, the difference was gone.",
    unit: "",
    rows: [["In native waters", 0.64], ["Newcomers", 0.35]],
    note: "Parasites per fish, in populations with infected fish",
  },
  S1: {
    text: "Nearly all the parasites known from home were missing. Only 8.5 % of the species were found in both places.",
    unit: " %",
    rows: [["Known from home", 100], ["Still there", 8.5]],
    note: "Parasite species of the home range",
  },
  S2: {
    text: "The fish lost old parasites but picked up new ones. Counting both, there are too few data to say if they had fewer than at home.",
  },
  S3: {
    text: "Only five species could be compared with local fish. That is too few to tell.",
  },
  T1: {
    text: "At the average site, local mussels carried about five kinds of parasite. The newcomers carried about two.",
    unit: "",
    rows: [["Locals", 4.8], ["Newcomers", 2.1]],
    note: "Kinds of parasite per site",
  },
  T2: {
    text: "Infection was more common in local mussels. The result is only just statistically significant.",
    unit: " %",
    rows: [["Locals", 151], ["Newcomers", 64]],
    note: "Shares infected with each parasite, added up, so the sum can pass 100 %",
  },
};

export const STUDIES = {
  pettersen2016: {
    look: "minnow",
    name: "The minnow",
    caption: "Eurasian minnow",
    H: "Newcomers lose some of their enemies. That leaves more energy for growing and breeding.",
    O: "Newcomers against the same fish in its native waters. Counted: kinds of parasite, infected fish and parasites per fish.",
    C: "Norway. 43 populations, 1278 fish.",
    E: "The same number of kinds, but fewer parasites per fish.",
  },
  sheath2015: {
    look: "catfish",
    name: "The catfish and six others",
    caption: "Wels catfish, one of seven fishes studied",
    H: "Losing parasites helps a newcomer to settle and spread.",
    O: "Newcomers against their own kind back home, and against local fish. Counted: kinds of parasite.",
    C: "England and Wales. Mostly still, lowland waters. Few populations, so a real difference can be missed.",
    E: "Most old parasites were gone, but new ones had arrived.",
  },
  taskinen2020: {
    look: "mussel",
    name: "The mussels",
    caption: "Freshwater mussel, one of eight mussels and clams studied",
    H: "Newcomers suffer less from parasites than the locals they compete with.",
    O: "Newcomers against locals in the same water. Counted: kinds of parasite, and how common each one is.",
    C: "One water in Estonia, seven in Poland.",
    E: "Newcomers had fewer than half as many kinds of parasite.",
  },
};

export const DIMENSIONS = {
  H: { label: "What they expected", term: "Hypothesis" },
  O: { label: "What they compared and counted", term: "Operationalisation" },
  C: { label: "Where and with how many", term: "Context" },
  E: { label: "What they found", term: "Evidence" },
};

export const DIFFERENCES = {
  meaning: { title: "They meant different things", text: "The question itself changes. Two studies can both be right and still give different answers." },
  measurement: { title: "They counted different things", text: "The question stays the same, but the way of checking it changes." },
};

// Who each study compares the newcomers with, and what that can tell us
export const WHOM = {
  pettersen2016: {
    can: "Did the newcomers leave parasites behind?",
    cannot: "Do they have fewer parasites than the locals?",
  },
  sheath2015: {
    local: "minnow",
    can: "Both questions. They get their own answers.",
  },
  taskinen2020: {
    local: "mussel",
    can: "Do the newcomers have fewer parasites than the locals?",
    cannot: "Did they leave parasites behind?",
  },
};

// The same minnows, counted in three ways. Numbers come from the rows in TESTS.
export const COUNTS = {
  P1: { label: "Kinds of parasite", unit: "Kinds of parasite, predicted from the samples. The colours only tell kinds apart. Drawn far larger than life.", caption: "The parasites on the tail fin belong to about four kinds in each group." },
  P2: { label: "Infected fish", unit: "Infected fish out of every 100.", caption: "The statistics printed in the paper do not fit together, so this stays open." },
  P3: { label: "Parasites per fish", unit: "Parasites on every 100 fish, in populations with infected fish.", caption: "Among infected fish only, the difference was gone." },
};

export const HIK = {
  pettersen2016: "“Undecided”, compared with home. Here the answer changes with what is counted.",
  sheath2015: "“Supported”, compared with home. Here that holds for the original parasites, but not clearly for all parasites.",
  taskinen2020: "Not listed. The last search for studies was in 2016.",
};

export const WORDS = [
  ["Parasite", "A small animal or other organism that lives on or in another one and feeds on it."],
  ["Newcomer", "A species that people brought to a place where it did not live before. The papers say introduced, non-native or invasive."],
  ["Local", "A species that belongs to that place. The papers say native."],
  ["p value", "How surprising the data would be if there were no difference. Below 0.05 is usually called significant."],
  ["95 % range", "The values that fit the data. A long range means the study cannot say much. The papers say confidence interval."],
];
