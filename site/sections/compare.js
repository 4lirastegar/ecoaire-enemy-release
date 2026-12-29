// The three studies side by side: one column per study, one row per part of H-O-C-E.
import { COMPARISONS, DIMENSIONS, MEASURES, STUDIES, VERDICT } from "../content.js";
import { data } from "../data.js";
import { animal, sign } from "../drawings.js";
import { $, esc } from "../parts.js";

const measureOf = (test) => Object.values(MEASURES).find((measure) => measure.tests.includes(test.id));

function pages(list) {
  const numbers = [...new Set(list.map((claim) => claim.page))].sort((a, b) => a - b);
  return `${numbers.length > 1 ? "Pages" : "Page"} ${numbers.join(", ")}`;
}

function results(key) {
  return `<span class="results">${data.tests.filter((test) => test.study === key).map((test) =>
    `<span>${sign(test.verdict)}<span>Fewer ${measureOf(test).label} ${COMPARISONS[test.comparison].short}? <b>${VERDICT[test.verdict]}</b></span></span>`).join("")}</span>`;
}

function cell(key, dimension) {
  const study = STUDIES[key];
  const list = data.claims.filter((claim) => claim.study === key && claim.dimension === dimension);
  return `<td><button type="button" data-claims="${list.map((claim) => claim.id).join(" ")}" data-title="${study.name}: ${DIMENSIONS[dimension].label.toLowerCase()}">
    <b class="name">${study.name} <small>${esc(data.studies[key].short)}</small></b>
    <span>${esc(data.summaries[key][dimension])}</span>
    ${dimension === "E" ? results(key) : ""}
    <small class="pages">${pages(list)}</small></button></td>`;
}

export function drawCompare() {
  const { definition, definition_source: source } = data.hypothesis;
  $("definition").innerHTML = `“${esc(definition)}” <a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.short)}</a>`;
  const keys = Object.keys(STUDIES);
  $("table").innerHTML = `<table>
    <thead><tr><td></td>${keys.map((key) => `<th scope="col">
      ${animal(STUDIES[key].look, `Drawing: ${STUDIES[key].caption}`)}
      <b>${STUDIES[key].name}</b><small>${esc(data.studies[key].short)}</small></th>`).join("")}</tr></thead>
    <tbody>${Object.entries(DIMENSIONS).map(([dimension, { label, term }]) => `<tr>
      <th scope="row">${label}<small>${term}</small></th>${keys.map((key) => cell(key, dimension)).join("")}</tr>`).join("")}</tbody>
  </table>`;
}
