// The lake bed: Hi Knowledge, the words and the papers.
import { HIK, WORDS } from "../content.js";
import { data } from "../data.js";
import { $, esc } from "../parts.js";

const pairs = (list) => list.map(([term, text]) => `<div><dt>${esc(term)}</dt><dd>${esc(text)}</dd></div>`).join("");

export function drawAbout() {
  $("hik").innerHTML = pairs(Object.entries(HIK).map(([key, text]) => [data.studies[key].short, text]));
  $("words").innerHTML = pairs(WORDS);
  $("papers").innerHTML = Object.values(data.studies).map((study) =>
    `<li>${esc(study.authors)} (${study.year}) ${esc(study.title)}. ${esc(study.journal)}.
      <a href="papers/${study.file}" target="_blank" rel="noopener">Read the paper</a>.
      <a href="${esc(study.mirror)}" target="_blank" rel="noopener">Source of the copy</a>. DOI ${esc(study.doi)}, ${esc(study.licence)}</li>`).join("");
}
