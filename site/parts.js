// Small pieces of HTML that several sections use.
import { VERDICT } from "./content.js";
import { sign } from "./drawings.js";

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

export const $ = (id) => document.getElementById(id);

export const esc = (text) => String(text).replace(/[&<>"]/g, (ch) => ENTITIES[ch]);

/** The coloured mark with its word: Yes, No or Unclear. */
export const verdict = (value) => `<span class="verdict">${sign(value)}${VERDICT[value]}</span>`;

/** A remark on a number that must not be read without it. */
export const warning = (text) => (text ? `<p class="warning"><b>Take care.</b> ${esc(text)}</p>` : "");

/** A button that opens the passages behind a statement, or behind one test. sources.js reads the attributes. */
export const sourceButton = (ids, title, test) =>
  `<button type="button" class="more" data-claims="${ids.join(" ")}" data-title="${esc(title)}" ${test ? `data-test="${test}"` : ""}>${
    test ? "Numbers and passage" : "See the passages"}</button>`;

/** Buttons of which one is chosen. */
export function choices(name, items, chosen) {
  return `<div class="choices" role="group" aria-label="${esc(name)}">${items.map(([key, label]) =>
    `<button type="button" data-key="${key}" aria-pressed="${key === chosen}">${esc(label)}</button>`).join("")}</div>`;
}

/** Call back with the key when one of the choices inside the element is pressed. */
export function onChoice(element, act) {
  element.addEventListener("click", (event) => {
    const button = event.target.closest(".choices button");
    if (!button) return;
    for (const other of button.parentElement.children) other.setAttribute("aria-pressed", other === button);
    act(button.dataset.key);
  });
}
