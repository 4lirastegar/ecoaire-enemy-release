// Entry point: draws the sections in the order of the page.
import { BED, SHORE } from "./drawings.js";
import { $ } from "./parts.js";
import { drawAbout } from "./sections/about.js";
import { drawAsk } from "./sections/ask.js";
import { drawCompare } from "./sections/compare.js";
import { listenForSources } from "./sections/sources.js";
import { drawWhy } from "./sections/why.js";

$("shore").innerHTML = SHORE;
$("bed").innerHTML = BED;
drawCompare();
drawWhy();
drawAsk();
drawAbout();
listenForSources();

// The sections are drawn by script, so jump to the requested one once it has its height.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
