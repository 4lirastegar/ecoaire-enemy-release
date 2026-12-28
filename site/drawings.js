// Hand-coded SVG drawings. Colours come from the classes in style.css.

const MINNOW_BODY = "M34 134C60 96 130 66 226 62C330 58 420 96 490 120L490 140C420 164 340 192 240 194C140 196 64 174 34 134Z";
const CATFISH_BODY = "M22 128C30 96 70 72 130 68C250 64 420 104 552 124L552 144C440 156 330 170 240 180C140 190 40 178 22 128Z";
const MUSSEL_BODY = "M58 142C62 88 122 48 206 38C330 26 480 66 556 138C568 152 560 166 540 174C440 212 300 224 200 214C112 206 58 186 58 142Z";

export const ANIMALS = {
  minnow: `
    <path class="fin" d="M484 122C515 108 540 84 570 62C558 98 556 146 572 188C542 166 516 146 484 138Z"/>
    <path class="ray" d="M500 124L560 82M502 129L557 112M502 133L557 146M500 137L560 172"/>
    <path class="fin" d="M286 66C304 40 322 26 342 20C346 46 356 66 374 80Z"/>
    <path class="ray" d="M304 66L336 30M322 69L342 36M342 73L347 48"/>
    <path class="fin" d="M338 182C350 206 366 220 384 226C382 204 388 186 402 168Z"/>
    <path class="fin" d="M246 192C254 212 266 222 282 226C282 210 284 200 290 188Z"/>
    <path class="body" d="${MINNOW_BODY}"/>
    <path class="belly" d="M44 144C120 160 240 164 486 132L490 140C420 164 340 192 240 194C146 196 74 176 44 144Z"/>
    <path class="spot" d="M170 108q12-10 24 0q-2 16-12 18q-10-2-12-18M212 104q12-10 26 0q-2 18-13 21q-11-3-13-21M256 104q12-10 26 0q-2 18-13 20q-11-2-13-20M300 106q12-9 24 0q-2 16-12 18q-10-2-12-18M342 110q10-8 22 0q-2 13-11 15q-9-2-11-15M382 115q9-6 18 0q-1 10-9 12q-8-2-9-12M418 119q7-5 15 0q-1 8-8 9q-6-1-7-9"/>
    <path fill="url(#shade)" d="${MINNOW_BODY}"/>
    <path class="glint" d="M150 84C220 70 320 72 400 98"/>
    <path class="fin" d="M150 152C172 152 194 162 206 180C184 184 162 176 150 152Z"/>
    <path class="line" d="M132 78C152 104 152 144 128 178M36 138C48 142 58 142 68 138"/>
    <circle class="eye" cx="84" cy="116" r="13"/><circle class="pupil" cx="84" cy="116" r="6.5"/><circle class="light" cx="80" cy="112" r="2.6"/>`,
  catfish: `
    <path class="fin" d="M262 166C330 190 460 184 552 146L550 132L262 150Z"/>
    <path class="ray" d="M290 164l6 12M320 164l6 14M350 162l6 15M380 160l6 15M410 157l6 14M440 153l6 13M470 149l6 11M500 144l6 9"/>
    <path class="fin" d="M546 122C566 112 582 116 588 132C584 150 566 156 546 146Z"/>
    <path class="fin" d="M214 74C220 54 230 44 242 40C246 54 246 66 244 78Z"/>
    <path class="body" d="${CATFISH_BODY}"/>
    <path class="belly" d="M26 142C100 162 220 164 420 154C360 166 300 173 240 180C140 190 48 180 26 142Z"/>
    <path class="spot" d="M180 92q14-8 24 2q-10 10-24-2M232 100q18-8 28 4q-16 8-28-4M290 104q14-6 24 4q-14 6-24-4M342 114q14-6 22 3q-12 6-22-3M250 128q14-6 24 3q-14 7-24-3M196 122q14-7 22 3q-12 7-22-3M394 122q12-5 20 3q-12 5-20-3M310 132q12-5 22 2q-12 7-22-2"/>
    <path fill="url(#shade)" d="${CATFISH_BODY}"/>
    <path class="glint" d="M96 80C190 66 320 88 440 112"/>
    <path class="fin" d="M136 160C160 162 186 176 194 200C166 202 142 188 136 160Z"/>
    <path class="line" d="M118 74C142 100 144 144 122 180M24 134C48 146 76 148 100 142"/>
    <path class="whisker" d="M46 104C36 60 90 24 158 34M40 150C44 190 70 208 100 206M58 160C68 184 86 192 112 190"/>
    <circle class="eye" cx="74" cy="106" r="7"/><circle class="pupil" cx="74" cy="106" r="3.5"/>`,
  mussel: `
    <path class="fin" d="M66 160C40 166 22 182 18 206C54 214 100 204 124 190Z"/>
    <path class="body" d="${MUSSEL_BODY}"/>
    <path class="belly" d="M62 160C150 190 360 196 558 158C554 166 548 171 540 174C440 212 300 224 200 214C122 207 70 190 62 160Z"/>
    <path fill="url(#shade)" d="${MUSSEL_BODY}"/>
    <path class="line" d="M84 138C92 98 142 64 208 54C318 44 440 76 512 134C430 178 300 192 206 184C134 178 84 164 84 138M112 130C122 100 160 76 210 68C304 60 396 84 456 126C384 158 290 168 212 160C156 154 114 146 112 130M144 118C156 98 180 86 214 80C284 74 346 92 390 116C338 136 276 142 220 136C180 132 150 126 144 118M176 104C186 94 200 90 220 88C262 86 296 96 322 106C290 116 256 118 226 114C200 112 184 108 176 104"/>
    <path class="glint" d="M150 60C230 34 380 46 470 92"/>`,
};

export function animal(look, label = "") {
  const role = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  const bubbles = label ? '<g class="bubbles"><circle cx="22" cy="58" r="9"/><circle cx="2" cy="22" r="6"/><circle cx="34" cy="2" r="13"/><circle cx="16" cy="-34" r="5"/></g>' : "";
  return `<svg class="animal ${look}" viewBox="0 0 600 240" ${role}>${bubbles}${ANIMALS[look]}</svg>`;
}

const SIGNS = { support: "M5.5 10.5l3 3 6-7", contradict: "M6.5 6.5l7 7m0-7l-7 7", neutral: "M5.5 10h9" };

export function sign(verdict) {
  return `<svg class="sign ${verdict}" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"/><path d="${SIGNS[verdict]}"/></svg>`;
}

/** Gyrodactylus: a flatworm under a millimetre long that holds on with hooks. */
const PARASITE = `<g id="parasite"><path d="M0-15C6-15 6-8 6-2C6 5 4 9 3 12H-3C-4 9-6 5-6-2C-6-8-6-15 0-15Z"/><path d="M-3 10C-10 12-9 20 0 20S10 12 3 10Z"/><path d="M-3-14v-3M3-14v-3M-6 18l-2 3M-2 20l-1 3M2 20l1 3M6 18l2 3" fill="none" stroke-width="2" stroke-linecap="round"/></g>`;

const SMALL_FISH = `<path id="small-fish" d="M-11 0C-6-7 4-7 8-1L13-5V5L8 1C4 7-6 7-11 0Z"/>`;

const pine = (x, y, h) =>
  `<path d="M${x} ${y - h}l${h * 0.2} ${h * 0.42}h${-h * 0.09}l${h * 0.17} ${h * 0.3}h${-h * 0.1}l${h * 0.14} ${h * 0.28}h${-h * 0.64}l${h * 0.14} ${-h * 0.28}h${-h * 0.1}l${h * 0.17} ${-h * 0.3}h${-h * 0.09}z"/>`;
const pines = (list) => list.map(([x, y, h]) => pine(x, y, h)).join("");

export const SHORE = `
<svg viewBox="0 0 1600 460" preserveAspectRatio="xMidYMax slice">
  <defs>
    ${PARASITE}${SMALL_FISH}
    <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c391"/><stop offset=".35" stop-color="#9dbb9c"/><stop offset="1" stop-color="#377a75"/></linearGradient>
    <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d99f86"/><stop offset="1" stop-color="#efb98f"/></linearGradient>
    <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8876c"/><stop offset="1" stop-color="#c7a07b"/></linearGradient>
  </defs>
  <circle class="shift" cx="1130" cy="128" r="158" fill="#fff3cf"/>
  <path fill="url(#far)" d="M0 214C130 150 220 118 330 150S520 226 660 190 880 96 1010 128 1230 226 1370 176 1520 128 1600 150V300H0Z"/>
  <path fill="url(#mid)" d="M0 250C180 190 330 214 480 244S760 262 930 238 1200 206 1340 222 1520 250 1600 226V310H0Z"/>
  <path fill="#6d7b52" d="M0 268C120 246 270 258 420 276S560 288 640 292L640 310H0Z"/>
  <g fill="#3f5a41">${pines([[40, 276, 104], [84, 272, 134], [132, 274, 96], [176, 276, 118], [226, 278, 84], [282, 282, 100], [326, 284, 70], [388, 286, 82], [440, 288, 54]])}</g>
  <path fill="#6d7b52" d="M1600 262C1500 244 1400 262 1310 280S1220 292 1180 296V310H1600Z"/>
  <g fill="#3f5a41">${pines([[1256, 292, 58], [1306, 288, 84], [1352, 284, 66], [1404, 280, 106], [1452, 276, 86], [1500, 274, 126], [1552, 272, 100]])}</g>
  <rect y="292" width="1600" height="168" fill="url(#lake)"/>
  <g class="shift" fill="#fff3cf"><path opacity=".85" d="M1040 304h180l-10 6h-160z"/><path opacity=".7" d="M1066 322h136l-12 6h-112z"/><path opacity=".55" d="M1030 342h196l-14 7h-168z"/><path opacity=".4" d="M1078 364h112l-12 7h-88z"/><path opacity=".28" d="M1048 390h164l-14 8h-138z"/></g>
  <g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3" opacity=".32"><path d="M120 330h110M330 352h80M210 392h150M520 330h70M640 374h120M820 344h60M880 410h130M1320 340h90M1400 384h140M60 424h120M470 430h110"/></g>
  <g class="shift" fill="#23301f" stroke="#23301f"><use href="#parasite" transform="translate(938 118) rotate(-24)"/><use href="#parasite" transform="translate(902 172) rotate(18) scale(.9)"/><use href="#parasite" transform="translate(950 216) rotate(-8) scale(.8)"/><use href="#parasite" transform="translate(896 254) rotate(30) scale(.7)"/></g>
  <g class="shift"><g transform="translate(1124 104) rotate(20) scale(-.6 .6) translate(-300 -120)" class="animal minnow">${ANIMALS.minnow}</g></g>
  <g class="shift"><g transform="translate(330 -8) scale(1.05)" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="4" opacity=".85"><path d="M560 352q28-12 58 0M536 366q50-18 108 0M574 330q-6-18-22-26M590 324q0-20-4-34M606 330q8-16 24-22"/></g></g>
  <g fill="none" stroke-linecap="round" stroke="#2f4a35" stroke-width="7"><path d="M1420 470C1416 400 1424 320 1446 250M1462 470C1466 400 1462 330 1440 286M1506 470C1502 380 1516 300 1540 226M1548 470C1552 400 1546 340 1526 300M1588 470C1584 410 1590 350 1606 300M34 470C30 410 24 360 4 318M70 470C70 400 78 340 98 282M112 470C110 420 104 380 88 350"/></g>
  <g fill="#6b4326"><rect x="1440" y="226" width="15" height="58" rx="7.5" transform="rotate(14 1447 255)"/><rect x="1534" y="198" width="16" height="62" rx="8" transform="rotate(16 1542 229)"/><rect x="92" y="256" width="14" height="54" rx="7" transform="rotate(16 99 283)"/></g>
</svg>`;

export const BED = `
<svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice">
  <g fill="none" stroke-linecap="round">
    <g stroke="#2c6a5c" stroke-width="12"><path d="M130 280C90 210 170 160 130 80M180 280C220 220 160 170 204 110M1420 280C1380 200 1450 150 1420 60M1476 280C1510 220 1456 180 1494 120"/></g>
    <g stroke="#4b8a5f" stroke-width="8"><path d="M230 280C200 230 260 190 236 140M92 280C60 240 100 200 74 160M1376 280C1350 236 1396 200 1366 150M1530 280C1560 236 1520 200 1548 164"/></g>
  </g>
  <path fill="#5a4a30" d="M0 216C220 184 420 226 640 210S1080 180 1290 208 1500 222 1600 200V300H0Z"/>
  <path fill="#3b3020" d="M0 254C260 230 480 262 760 246S1240 232 1600 250V300H0Z"/>
  <g><path fill="#7d7a68" d="M330 236c4-34 40-46 74-40s52 26 48 46z"/><path fill="#9a9782" d="M340 214c14-18 40-22 62-16-20 0-40 6-62 16z"/>
  <path fill="#6b6858" d="M430 250c2-24 26-34 52-30s40 18 38 34z"/><path fill="#7d7a68" d="M1120 240c0-40 44-58 88-50s62 34 56 58z"/><path fill="#9a9782" d="M1134 212c16-20 46-26 72-20-24 0-48 8-72 20z"/><path fill="#6b6858" d="M1240 256c2-20 22-30 44-26s34 16 32 28z"/></g>
  <g class="animal mussel" transform="translate(690 168) rotate(-12) scale(.22)">${ANIMALS.mussel}</g>
  <g class="animal mussel" transform="translate(836 184) rotate(16) scale(.17)">${ANIMALS.mussel}</g>
</svg>`;
