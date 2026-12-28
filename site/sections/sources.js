// The panel with the exact passages, each one marked on the page of the paper.
import { claims, data, places, tests } from "../data.js";
import { $, esc } from "../parts.js";

function page(id, label) {
  const { picture, ratio, boxes } = places[id];
  const percent = (value) => `${(value * 100).toFixed(2)}%`;
  return `<div class="page" tabindex="0" role="region" aria-label="${esc(label)}">
    <div class="sheet" style="aspect-ratio:1/${ratio}"><img src="${picture}" alt="">
      ${boxes.map(([x, y, w, h]) => `<mark style="left:${percent(x)};top:${percent(y)};width:${percent(w)};height:${percent(h)}"></mark>`).join("")}</div>
  </div>`;
}

function passage(id) {
  const claim = claims[id];
  const study = data.studies[claim.study];
  const inFile = claim.pdf_page === claim.page ? "" : ` (page ${claim.pdf_page} of the PDF)`;
  return `<article>
    <h3>${esc(claim.summary)}</h3>
    <blockquote>“${esc(claim.quote)}”</blockquote>
    ${page(id, `${study.short}, page ${claim.page}, with the quote marked`)}
    <p>${esc(study.short)}, page ${claim.page}${inFile}.
      ${claim.source === "extraction" ? "" : "The extraction missed this passage; it was added in the review."}
      <a href="papers/${study.file}#page=${claim.pdf_page}" target="_blank" rel="noopener">Open the paper at this page</a> ·
      <a href="#${id}">Link to this passage</a></p>
  </article>`;
}

function numbers({ result, note, caveat }) {
  return `<p class="numbers">${esc(result)}</p>${note ? `<p>${esc(note)}</p>` : ""}${caveat ? `<p><b>Take care.</b> ${esc(caveat)}</p>` : ""}`;
}

/** Scroll every page picture to its first marked line. */
function showMarks() {
  for (const box of $("source-body").querySelectorAll(".page")) {
    const mark = box.querySelector("mark");
    const last = [...box.querySelectorAll("mark")].at(-1);
    box.scrollTop = (mark.offsetTop + last.offsetTop) / 2 - box.clientHeight / 2;
    box.scrollLeft = last.offsetLeft - 16;
  }
}

function open({ claims: ids, title, test }) {
  $("source-title").textContent = title;
  $("source-body").innerHTML = (test ? numbers(tests[test]) : "") + ids.split(" ").map(passage).join("")
    + `<p class="credit">Pages reproduced under CC BY 4.0. The yellow marks were added here.</p>`;
  $("source").showModal();
  $("source").scrollTop = 0;
  showMarks();
}

/** A link such as #pettersen-12 opens that passage. */
function openFromAddress() {
  const id = location.hash.slice(1);
  if (!claims[id]) return;
  $("source").close();
  open({ claims: id, title: data.studies[claims[id].study].short });
}

export function listenForSources() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-claims]");
    if (button) open(button.dataset);
    else if (event.target === $("source")) $("source").close();
  });
  $("close").addEventListener("click", () => $("source").close());
  $("source").addEventListener("close", () => {
    if (claims[location.hash.slice(1)]) history.replaceState(null, "", location.pathname + location.search);
  });
  window.addEventListener("hashchange", openFromAddress);
  openFromAddress();
}
