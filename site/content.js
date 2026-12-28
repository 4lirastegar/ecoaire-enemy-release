// Labels and explanations. Everything taken from the papers comes from data/data.json:
// quotes, pages, results, numbers and the plain summaries.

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

export const STUDIES = {
  pettersen2016: { look: "minnow", name: "The minnow", caption: "Eurasian minnow" },
  sheath2015: { look: "catfish", name: "The catfish and six others", caption: "Wels catfish, one of seven fishes studied" },
  taskinen2020: { look: "mussel", name: "The mussels", caption: "Freshwater mussel, one of eight mussels and clams studied" },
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
  context: { title: "They looked in different places", text: "The question and the counting can be the same, and the answer can still depend on the animal, the water and the amount of data." },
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

// The same minnows, counted in three ways. The numbers come from data.json.
export const COUNTS = {
  P1: { label: "Kinds of parasite", unit: "Kinds of parasite, predicted from the samples. The colours only tell kinds apart. Drawn far larger than life." },
  P2: { label: "Infected fish", unit: "Infected fish out of every 100." },
  P3: { label: "Parasites per fish", unit: "Parasites on every 100 fish, in populations with infected fish." },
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
