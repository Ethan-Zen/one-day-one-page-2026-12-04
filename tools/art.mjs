// Flat vector art for the page: three lead scenes, drawn at the exact pixel
// size of the box they sit in, plus the small beat glyphs used in the lists.

export const INK = '#1b1a17';
export const PAPER = '#f4efe4';
export const RED = '#b8342a';
export const BLUE = '#1f4a6d';
export const AMBER = '#d99427';
export const GREEN = '#3d6b4a';
export const SLATE = '#4a5568';

export const BEAT_COLOUR = {
  conflict: RED,
  energy: '#b45b1e',
  economy: GREEN,
  politics: BLUE,
  disaster: '#7a5ea8',
  labour: '#8a6a1f',
  climate: '#2f7a6a',
  science: '#2c6b8f',
  sport: '#a04a6b',
};

// A 13px glyph: a filled dot with a white mark that says which beat it is.
export function glyph(beat, size = 13) {
  const c = BEAT_COLOUR[beat] ?? SLATE;
  const m = {
    conflict: '<path d="M6.5 2.6 10.6 10.4H2.4z" fill="#fff"/>',
    energy: '<path d="M7.6 2.4 3.4 7.6h2.8L5.4 11l4.2-5.2H6.8z" fill="#fff"/>',
    economy: '<path d="M6.9 10.6V3.2m0 0L4.2 5.8M6.9 3.2l2.7 2.6" stroke="#fff" stroke-width="1.5" fill="none"/>',
    politics: '<path d="M2.6 5.2 6.5 3l3.9 2.2zM3.4 5.9h6.2v3.4H3.4z" fill="#fff"/>',
    disaster: '<path d="M6.5 2.6c1.9 2.3 2.9 3.8 2.9 5.2a2.9 2.9 0 0 1-5.8 0c0-1.4 1-2.9 2.9-5.2z" fill="#fff"/>',
    labour: '<circle cx="6.5" cy="5.2" r="2.1" fill="#fff"/><path d="M2.8 11c.5-2 2-3 3.7-3s3.2 1 3.7 3z" fill="#fff"/>',
    climate: '<circle cx="6.5" cy="6.5" r="3.1" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M6.5 1.6v9.8M1.6 6.5h9.8" stroke="#fff" stroke-width="1.1"/>',
    science: '<circle cx="5" cy="5" r="1.9" fill="#fff"/><circle cx="8.6" cy="8.4" r="1.4" fill="#fff"/><path d="M6.7 4.4 7.6 8" stroke="#fff" stroke-width="1"/>',
    sport: '<circle cx="6.5" cy="6.5" r="3.6" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M6.5 2.9v7.2M2.9 6.5h7.2" stroke="#fff" stroke-width="1.1"/>',
  }[beat] ?? '<circle cx="6.5" cy="6.5" r="2.6" fill="#fff"/>';
  return `<svg width="${size}" height="${size}" viewBox="0 0 13 13" aria-hidden="true"><circle cx="6.5" cy="6.5" r="6.5" fill="${c}"/>${m}</svg>`;
}

const ico = (x, y, w, h, body, label) =>
  `<svg class="ico" x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 100 33" preserveAspectRatio="none">${body}</svg>`;

// ---- scene 1: the night the missiles came ----
function strike() {
  const drone = (x, y, s) =>
    `<g transform="translate(${x} ${y}) scale(${s})">` +
    '<rect x="-0.4" y="-0.5" width="8.8" height="1.1" fill="#0b111c"/>' +
    '<rect x="2.6" y="-0.4" width="2.8" height="2.6" rx="0.6" fill="#0b111c"/>' +
    '<ellipse cx="0" cy="-0.4" rx="2.6" ry="0.42" fill="#0b111c" opacity="0.7"/>' +
    '<ellipse cx="8" cy="-0.4" rx="2.6" ry="0.42" fill="#0b111c" opacity="0.7"/>' +
    '<path d="M3.2 2.2v1.1M4.8 2.2v1.1" stroke="#0b111c" stroke-width="0.5"/>' +
    '<circle cx="4" cy="3.5" r="0.5" fill="#e35d3f"/></g>';
  // A column of smoke: ellipses stacked along a rising, drifting line.
  const smoke = [
    [50, 15.5, 4.6, 3.4, 0.9],
    [51.4, 11.6, 4.9, 3.2, 0.78],
    [53.2, 8.2, 4.4, 2.9, 0.62],
    [55.6, 5.4, 3.6, 2.4, 0.45],
    [58.4, 3.4, 2.6, 1.8, 0.3],
  ]
    .map(([cx, cy, rx, ry, o]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#3f444c" opacity="${o}"/>`)
    .join('');
  return `${ico(
    0,
    0,
    100,
    33,
    `<defs>
      <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1220"/><stop offset="0.5" stop-color="#1c2841"/><stop offset="0.86" stop-color="#7a4a2c"/><stop offset="1" stop-color="#2e2119"/>
      </linearGradient>
      <radialGradient id="s1f" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ffca6e" stop-opacity="0.8"/><stop offset="0.45" stop-color="#f08b3a" stop-opacity="0.32"/><stop offset="1" stop-color="#f08b3a" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="s1g" cx="0.5" cy="1" r="0.55">
        <stop offset="0" stop-color="#ffb347" stop-opacity="0.6"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/>
      </radialGradient>
     </defs>
     <rect width="100" height="33" fill="url(#s1)"/>
     <circle cx="88" cy="5" r="2.3" fill="#f4e8cc" opacity="0.85"/>
     <circle cx="88" cy="5" r="5.4" fill="#f4e8cc" opacity="0.08"/>
     ${drone(8, 4.2, 0.9)}${drone(29, 10.4, 0.62)}${drone(70, 3.6, 0.72)}
     <path d="M70.4 1.4 62.8 12.6l-2.4-0.4z" fill="#ffd79a" opacity="0.9"/>
     <path d="M70.4 1.4 61.6 12.2l-1-0.2z" fill="#fff3dc" opacity="0.85"/>
     <circle cx="62.4" cy="12.4" r="1.5" fill="#ffca6e" opacity="0.45"/>
     <circle cx="62.4" cy="12.4" r="0.7" fill="#fff7e8"/>
     <rect x="0" y="19.6" width="100" height="9.6" fill="#0b121e"/>
     <g fill="#0b121e">
       <rect x="0" y="14.6" width="11" height="14.6"/><rect x="11.4" y="11.8" width="8.6" height="17.4"/>
       <rect x="20.4" y="16.2" width="9.4" height="13"/><rect x="30.2" y="13" width="7.6" height="16.2"/>
       <rect x="38.2" y="16.8" width="6.2" height="12.4"/>
       <rect x="56.6" y="17" width="6.4" height="12.2"/><rect x="63.4" y="13.6" width="8.6" height="15.6"/>
       <rect x="72.4" y="16.4" width="8" height="12.8"/><rect x="80.8" y="12.4" width="8.4" height="16.8"/>
       <rect x="89.6" y="16" width="10.4" height="13.2"/>
     </g>
     <g fill="#dcc08e" opacity="0.55">
       <rect x="2" y="17" width="1.3" height="1.3"/><rect x="5" y="20" width="1.3" height="1.3"/><rect x="8" y="23" width="1.3" height="1.3"/>
       <rect x="13.4" y="14" width="1.3" height="1.3"/><rect x="16.4" y="17.4" width="1.3" height="1.3"/><rect x="13.4" y="21" width="1.3" height="1.3"/>
       <rect x="22.4" y="18.4" width="1.3" height="1.3"/><rect x="25.4" y="22" width="1.3" height="1.3"/>
       <rect x="31.8" y="15.4" width="1.3" height="1.3"/><rect x="34.8" y="19.4" width="1.3" height="1.3"/>
       <rect x="65.4" y="16" width="1.3" height="1.3"/><rect x="68.4" y="19.6" width="1.3" height="1.3"/>
       <rect x="74.4" y="18.4" width="1.3" height="1.3"/><rect x="77.4" y="21.8" width="1.3" height="1.3"/>
       <rect x="82.8" y="14.8" width="1.3" height="1.3"/><rect x="85.8" y="18.4" width="1.3" height="1.3"/>
       <rect x="91.6" y="18.2" width="1.3" height="1.3"/><rect x="94.6" y="21.6" width="1.3" height="1.3"/>
     </g>
     <path d="M45.6 30.4 47 25.6l1.8 1.2 2.2-1.4 2.6 1.6 2.2-1 2.4 4.4z" fill="#0b121e"/>
     <rect x="0" y="19.6" width="100" height="10.8" fill="url(#s1g)"/>
     ${smoke}
     <g fill="#f2a13c">
       <path d="M49.4 24.8c1.4-2 .5-3.8 2-5.2-.3 2 1.4 2.8 1 5.2z"/>
       <path d="M52.8 25.6c1-1.4.4-2.8 1.4-3.8-.2 1.4.9 2 .6 3.8z"/>
     </g>
     <circle cx="51.2" cy="25.6" r="7.4" fill="url(#s1f)"/>
     <g>
       <rect x="3.4" y="24.2" width="17.4" height="5.6" rx="1" fill="#efe7d3"/>
       <rect x="3.4" y="24.2" width="17.4" height="2" rx="0.7" fill="#b8342a"/>
       <rect x="5.6" y="26" width="4.6" height="1.6" rx="0.4" fill="#2f5f96"/>
       <rect x="10.6" y="26" width="2.2" height="1.6" rx="0.4" fill="#c0392b"/>
       <rect x="16.4" y="26.6" width="0.7" height="2" fill="#a8302a"/>
       <rect x="15.6" y="27.3" width="2.3" height="0.7" fill="#a8302a"/>
       <circle cx="7.2" cy="30.2" r="1.3" fill="#171d26"/><circle cx="17.2" cy="30.2" r="1.3" fill="#171d26"/>
     </g>
     <g>
       <rect x="24.6" y="25.4" width="14.6" height="1.8" rx="0.6" fill="#dcd4c0"/>
       <circle cx="25.8" cy="23.4" r="1.2" fill="#eccba6"/><path d="M24.3 23h3.1l.4-1.6h-3.9z" fill="#d99427"/>
       <path d="M24.8 24.4h2.2l.8 2.8h-3.7z" fill="#16202e"/>
       <circle cx="38.2" cy="23.4" r="1.2" fill="#eccba6"/><path d="M36.7 23h3.1l.4-1.6h-3.9z" fill="#c9d3dd"/>
       <path d="M37.2 24.4h2.2l.8 2.8h-3.7z" fill="#16202e"/>
       <path d="M26.2 27.4 25 30.2M29.4 27.4 30.6 30.2M34 27.4 32.8 30.2M37.2 27.4 38.4 30.2" stroke="#16202e" stroke-width="1"/>
     </g>
     <rect x="0" y="31.8" width="100" height="1.2" fill="#080f19"/>`,
    'strike'
  )}`;
}

// ---- scene 2: the strait ----
function tanker() {
  return `${ico(
    0,
    0,
    100,
    33,
    `<defs>
      <linearGradient id="s2a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c5b4a"/><stop offset="1" stop-color="#c58a52"/></linearGradient>
      <linearGradient id="s2b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d4459"/><stop offset="1" stop-color="#0e2a3a"/></linearGradient>
     </defs>
     <rect width="100" height="20" fill="url(#s2a)"/>
     <rect y="20" width="100" height="13" fill="url(#s2b)"/>
     <circle cx="16" cy="8" r="4" fill="#f2d9a8" opacity="0.5"/>
     <g fill="#2b2a28">
       <path d="M8 21h44l-4 5H12z"/>
       <rect x="13" y="17" width="30" height="4"/>
       <rect x="38" y="12" width="8" height="9"/>
       <rect x="39.5" y="9" width="2" height="3"/>
       <rect x="44" y="13.5" width="1.4" height="1.4" fill="#e7c98a"/>
     </g>
     <g fill="#cf3f35">
       <path d="M17 18c2-3 3-4 5-5-1 2 0 3-1 5z"/>
       <path d="M21 18c1-4 3-5 4-6 0 2 1 4 0 6z"/>
     </g>
     <g fill="#3a3a38" opacity="0.85">
       <path d="M22 16c-3-5-1-9 2-12-1 4 2 5 1 8 2-2 3-1 4 0 1 2 0 3-1 4z"/>
       <path d="M30 14c-2-4 0-7 3-9-1 3 1 4 1 6 1 2 0 3-1 3z" opacity="0.7"/>
     </g>
     <g stroke="#cf3f35" stroke-width="0.8" fill="none" opacity="0.8">
       <path d="M74 6 84 12M70 9 80 15"/>
     </g>
     <g transform="translate(72 4)">
       <ellipse cx="4" cy="3" rx="5" ry="1.6" fill="#2b2a28"/>
       <rect x="1.5" y="2" width="5" height="2.2" fill="#3a3a38"/>
       <path d="M-0.6 3h-4M9.4 3h4" stroke="#2b2a28" stroke-width="0.7"/>
     </g>
     <g transform="translate(60 23)">
       <circle cx="0" cy="0" r="2.6" fill="#1b1a17"/>
       <g stroke="#1b1a17" stroke-width="0.8">
         <path d="M0-2.6v-1.6M0 2.6v1.6M-2.6 0h-1.6M2.6 0h1.6M-1.9-1.9l-1.1-1.1M1.9 1.9l1.1 1.1M1.9-1.9l1.1-1.1M-1.9 1.9l-1.1 1.1"/>
       </g>
     </g>
     <g stroke="#9fb6c4" stroke-width="0.6" opacity="0.6" fill="none">
       <path d="M0 24q6 1 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0"/>
       <path d="M0 28q6 1 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0"/>
     </g>`,
    'tanker'
  )}`;
}

// ---- scene 3: the payrolls print ----
function jobs() {
  const bars = [
    [8, 15],
    [20, 19],
    [32, 17],
    [44, 21],
    [56, 16],
    [68, 11],
    [80, 7],
  ];
  let out = '';
  for (const [x, h] of bars) {
    out += `<rect x="${x}" y="${26 - h}" width="8" height="${h}" fill="${h > 14 ? '#2c5c45' : '#8a9a86'}"/>`;
    out += `<rect x="${x}" y="${26 - h}" width="8" height="1.6" fill="#1b1a17" opacity="0.5"/>`;
  }
  return `${ico(
    0,
    0,
    100,
    33,
    `<rect width="100" height="33" fill="#f7f3e9"/>
     <rect y="26" width="100" height="0.9" fill="#1b1a17"/>
     <g stroke="#1b1a17" stroke-width="0.5" opacity="0.28">
       <path d="M0 22h100M0 18h100M0 14h100M0 10h100"/>
     </g>
     ${out}
     <path d="M10 12 22 9 34 11 46 6 58 9 70 13 84 17" fill="none" stroke="#b8342a" stroke-width="1.4"/>
     <g fill="#b8342a"><circle cx="46" cy="6" r="1.5"/></g>
     <g transform="translate(84 3)">
       <rect x="0" y="4" width="13" height="19" fill="#e7dcc4" stroke="#1b1a17" stroke-width="0.6"/>
       <rect x="0" y="4" width="13" height="3" fill="#1b1a17"/>
       <g stroke="#1b1a17" stroke-width="0.5"><path d="M2 10h9M2 12.6h9M2 15.2h6"/></g>
       <text x="6.5" y="21.4" font-family="Helvetica" font-size="2.6" fill="#b8342a" text-anchor="middle">41K</text>
     </g>
     <g transform="translate(66 12)" fill="#1b1a17">
       <circle cx="3" cy="3" r="2.2" fill="#e2b28c"/>
       <path d="M0.2 3.2h5.6" stroke="#d99427" stroke-width="1.6"/>
       <path d="M1 5.4h4l0.8 8H0.2z"/>
     </g>
     <rect x="0" y="30.6" width="100" height="2.4" fill="#1b1a17"/>`,
    'jobs'
  )}`;
}

export const SCENES = { strike, tanker, jobs };
