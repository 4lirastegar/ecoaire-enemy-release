// Differences in meaning (compared with whom?), in measurement (what is counted?) and in context.
import { COUNTS, DIFFERENCES, STUDIES, WHOM } from "../content.js";
import { data, tests } from "../data.js";
import { ANIMALS } from "../drawings.js";
import { $, choices, esc, onChoice, sourceButton, verdict, warning } from "../parts.js";

const place = (look, x, y, width, extra = "") =>
  `<g class="animal ${look} ${extra}" transform="translate(${x} ${y}) scale(${width / 600})">${ANIMALS[look]}</g>`;

// A plain shape for local fish that the study did not look at
const UNKNOWN = '<use href="#small-fish" class="unknown" transform="translate(566 276) scale(5.5)"/>';

/** Two lakes. The lines show which animals the study compares. */
function lakes(key) {
  const { look } = STUDIES[key];
  const used = new Set(data.tests.filter((test) => test.study === key).map((test) => test.comparison));
  const line = (comparison, path) => `<path class="link ${used.has(comparison) ? "on" : ""}" d="${path}"/>`;
  const spoken = `${STUDIES[key].name}: newcomers compared with ${[...used].map((c) => (c === "home" ? "their own kind back home" : "the locals")).join(" and with ")}.`;
  return `<svg viewBox="0 0 760 390" role="img" aria-label="${spoken}">
    <path class="lake" d="M18 196C10 110 92 62 178 70S318 118 312 204 236 330 150 318 26 280 18 196Z"/>
    <path class="lake" d="M402 190C392 84 478 34 578 42S750 104 744 206 660 356 556 348 412 296 402 190Z"/>
    <text x="165" y="42">Back home</text><text x="573" y="22">The new place</text>
    <g class="${used.has("home") ? "" : "faded"}">${place(look, 70, 150, 190)}<text x="165" y="262">its own kind</text></g>
    ${place(look, 470, 82, 200)}<text class="strong" x="570" y="186">newcomer</text>
    <g class="${used.has("neighbours") ? "" : "faded"}">${WHOM[key].local ? place(WHOM[key].local, 476, 236, 190, "local") : UNKNOWN}<text x="570" y="334">local</text></g>
    ${line("home", "M268 182C330 128 400 112 458 120")}
    ${line("neighbours", "M572 198V238")}
  </svg>`;
}

function showWhom(key) {
  const { can, cannot } = WHOM[key];
  $("whom").innerHTML = `${lakes(key)}
    <dl><div><dt>Can answer</dt><dd>${can}</dd></div>${cannot ? `<div><dt>Cannot answer</dt><dd>${cannot}</dd></div>` : ""}</dl>`;
}

const SHADES = ["#ffd45e", "#ff8f73", "#dbe9e4", "#9fd08a"];

/** One group of minnows, drawn for the chosen way of counting. */
function group(id, name, value) {
  const spots = (columns, step, draw) => (_, i) => draw(i, 14 + (i % columns) * step, 14 + Math.floor(i / columns) * step);
  const amount = id === "P3" ? Math.round(value * 100) : value;
  const picture = {
    P1: () => Array.from({ length: value }, (_, i) => `<use href="#parasite" transform="translate(${46 + i * 64} 140) scale(2.5)" fill="${SHADES[i]}" stroke="${SHADES[i]}"/>`),
    P2: () => Array.from({ length: 100 }, spots(10, 28, (i, x, y) => `<use href="#small-fish" class="${i < amount ? "infected" : ""}" x="${x}" y="${y}"/>`)),
    P3: () => Array.from({ length: amount }, spots(10, 28, (i, x, y) => `<use href="#parasite" transform="translate(${x} ${y}) scale(.5)" fill="${SHADES[0]}" stroke="${SHADES[0]}"/>`)),
  }[id]().join("");
  return `<figure><figcaption><b>${amount}</b> ${name.toLowerCase()}</figcaption>
    <svg viewBox="0 0 280 280" aria-hidden="true">${picture}</svg></figure>`;
}

function showCount(id) {
  $("count").innerHTML = `<p class="unit">${COUNTS[id].unit}</p><div class="groups">${tests[id].plain.rows.map(([name, value]) => group(id, name, value)).join("")}</div>
    <p class="result">Did the newcomers have fewer? ${verdict(tests[id].verdict)}</p>
    ${warning(tests[id].plain.warning)}
    <p>${esc(tests[id].plain.text)} ${sourceButton(tests[id].claims, `The minnow: ${COUNTS[id].label.toLowerCase()}`)}</p>`;
}

/** The written differences of one type, from data.json. */
function articles(type) {
  return data.differences.filter((item) => item.type === type).map((item) =>
    `<article><h4>${esc(item.title)}</h4><p>${esc(item.text)}</p>${sourceButton(item.claims, item.title)}</article>`).join("");
}

function part(type, tool = "") {
  const { title, text } = DIFFERENCES[type];
  $(type).innerHTML = `<header><h3>${title}</h3><p>${text}</p></header>
    ${tool && `<div class="tool">${tool}</div>`}
    <div class="articles">${articles(type)}</div>`;
}

export function drawWhy() {
  const studies = Object.entries(STUDIES).map(([key, study]) => [key, study.name]);
  part("meaning", `<p class="ask-tool">Fewer parasites than whom? Choose a study.</p>
    ${choices("Study", studies, "pettersen2016")}<div id="whom" aria-live="polite"></div>`);
  showWhom("pettersen2016");
  onChoice($("meaning"), showWhom);

  part("measurement", `<p class="ask-tool">One study of minnows, three ways to count. Choose one.</p>
    ${choices("Way to count", Object.entries(COUNTS).map(([id, count]) => [id, count.label]), "P1")}<div id="count" aria-live="polite"></div>`);
  showCount("P1");
  onChoice($("measurement"), showCount);

  part("context");
}
