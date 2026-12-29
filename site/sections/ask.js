// The question with two choices, its answers, and the overview of all questions.
import { COMPARISONS, MEASURES, NOT_TESTED, STUDIES, VERDICT } from "../content.js";
import { data, tests } from "../data.js";
import { animal } from "../drawings.js";
import { $, esc, sourceButton, verdict, warning } from "../parts.js";

const options = (list) => Object.entries(list).map(([key, item]) => `<option value="${key}">${item.label}</option>`).join("");
const gap = (measure, comparison) => NOT_TESTED[`${measure} ${comparison}`];
const matching = (measure, comparison) =>
  MEASURES[measure].tests.map((id) => tests[id]).filter((test) => test.comparison === comparison);

function bars({ rows, unit, note }) {
  const top = Math.max(...rows.map(([, value]) => value));
  return `<div class="bars">${rows.map(([name, value]) =>
    `<div><span>${name}</span><i style="width:${(value / top) * 100}%"></i><b>${value}${unit}</b></div>`).join("")}
    <p>${note}</p></div>`;
}

function answerCard(test) {
  const { look, name } = STUDIES[test.study];
  const { text, rows, unit, note, warning: remark } = test.plain;
  return `<article class="answer ${test.verdict}">
    ${animal(look)}
    <h3>${VERDICT[test.verdict]}</h3>
    <p class="who">${name} <small>${esc(data.studies[test.study].short)}</small></p>
    <p class="plain">${text}</p>
    ${rows ? bars({ rows, unit, note }) : ""}
    ${warning(remark)}
    ${sourceButton(test.claims, `${name}: numbers and passage`, test.id)}
  </article>`;
}

function drawGrid() {
  const cell = (measure, comparison) => {
    const found = matching(measure, comparison);
    const marks = found.map((test) => verdict(test.verdict)).join("") || gap(measure, comparison).title;
    const spoken = found.map((test) => `${data.studies[test.study].short}: ${VERDICT[test.verdict]}`).join(", ") || gap(measure, comparison).title;
    return `<td><button type="button" data-measure="${measure}" data-comparison="${comparison}"
      aria-label="Fewer ${MEASURES[measure].label} ${COMPARISONS[comparison].short}? ${esc(spoken)}">${marks}</button></td>`;
  };
  const columns = Object.keys(COMPARISONS);
  $("grid").innerHTML = `<table><thead><tr><th scope="col">Fewer …</th>${columns.map((c) => `<th scope="col">… ${COMPARISONS[c].short}?</th>`).join("")}</tr></thead>
    <tbody>${Object.keys(MEASURES).map((m) => `<tr><th scope="row">${MEASURES[m].label}</th>${columns.map((c) => cell(m, c)).join("")}</tr>`).join("")}</tbody></table>`;
}

function drawAnswers() {
  const measure = $("measure").value;
  const comparison = $("comparison").value;
  $("answers").innerHTML = matching(measure, comparison).map(answerCard).join("")
    || `<article class="answer none"><h3>${gap(measure, comparison).title}</h3><p class="plain">${gap(measure, comparison).text}</p></article>`;
  for (const button of $("grid").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", button.dataset.measure === measure && button.dataset.comparison === comparison);
  }
}

export function drawAsk() {
  $("measure").innerHTML = options(MEASURES);
  $("comparison").innerHTML = options(COMPARISONS);
  drawGrid();
  drawAnswers();
  $("measure").addEventListener("change", drawAnswers);
  $("comparison").addEventListener("change", drawAnswers);
  $("grid").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    $("measure").value = button.dataset.measure;
    $("comparison").value = button.dataset.comparison;
    drawAnswers();
    $("ask").scrollIntoView();
  });
}
