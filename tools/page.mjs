// Lays the page out as one 1024x1024 sheet of HTML and writes it to build/page.html.
// Everything is absolutely sized: every band has a fixed height and flex: none, so the
// browser cannot squeeze a row, and the whole sheet is 1024 tall by construction.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DAY, STATS, LEADS, REGIONS, ALSO, TAPE, DATE_CHECK } from './stories.mjs';
import { SCENES, glyph, BEAT_COLOUR, INK, PAPER, RED, BLUE } from './art.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const ORDER = ['Europe', 'Middle East', 'Asia-Pacific', 'Africa', 'Americas', 'World'];
const REGION_COLOUR = ['#b8342a', '#b45b1e', '#1f4a6d', '#7a5ea8', '#3d6b4a', '#2f7a6a'];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Region tallies: every story on the sheet carries one region, so the bar adds up to the count in the masthead.
const tally = Object.fromEntries(ORDER.map((r) => [r, 0]));
for (const l of LEADS) tally[l.region] = (tally[l.region] ?? 0) + 1;
for (const b of REGIONS) tally[b.name] = (tally[b.name] ?? 0) + b.items.length;
for (const a of ALSO) tally[a.region] = (tally[a.region] ?? 0) + 1;
const TOTAL = Object.values(tally).reduce((n, v) => n + v, 0);

const leadPanel = (l, i) => `
  <article class="lead">
    <div class="shot">${(SCENES[l.scene] ?? SCENES.strike)()}</div>
    <div class="lead-txt">
      <div class="kicker"><span class="dot" style="background:${BEAT_COLOUR[l.beat]}"></span>${esc(l.kicker)}</div>
      <h2>${esc(l.head)}</h2>
      <p>${esc(l.dek)}</p>
      <div class="src">${esc(l.source)}</div>
    </div>
  </article>`;

const regionBlock = (b, i) => `
  <section class="block" style="--accent:${REGION_COLOUR[i]}">
    <header><span class="rname">${esc(b.name)}</span><span class="rnote">${esc(b.note)}</span><span class="rcount">${tally[b.name]}</span></header>
    <ul>${b.items
      .map(
        (it) => `<li>${glyph(it.beat, 11)}<span class="it"><b>${esc(it.head)}</b><i>${esc(it.src)}</i></span></li>`
      )
      .join('')}</ul>
  </section>`;

const alsoItem = (a) => `<li>${glyph(a.beat, 9)}<span>${esc(a.text)}</span><i>${esc(a.src)}</i></li>`;

const tape = TAPE.map(
  ([name, v, chg]) =>
    `<div class="tick"><span class="tn">${esc(name)}</span><span class="tv">${v}</span><span class="tc" style="color:${chg.startsWith('+') ? '#e8b04b' : '#8fd0a8'}">${chg}</span></div>`
).join('');

const half = Math.ceil(ALSO.length / 2);

const html = `<!doctype html><html><head><meta charset="utf-8"><title>4 December 2026</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1024px;height:1024px;overflow:hidden}
  body{background:${PAPER};color:${INK};font-family:Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
  #page{width:1024px;height:1024px;padding:0 22px;display:flex;flex-direction:column;row-gap:6px}
  #page>*{flex:none}
  .mast{height:34px;margin:0 -22px;padding:0 22px;background:${INK};color:${PAPER};display:flex;align-items:center;justify-content:space-between;flex:none}
  .brand{font-family:Georgia,serif;font-size:13px;letter-spacing:.34em;font-weight:700}
  .mast .meta{font-size:8.2px;letter-spacing:.14em;text-transform:uppercase}
  .dateband{height:76px;display:flex;align-items:center;justify-content:space-between}
  h1{font-family:Georgia,serif;font-size:62px;line-height:1;letter-spacing:-.5px;white-space:nowrap}
  h1 em{font-style:normal;color:${RED}}
  .boxed{width:186px;border:1px solid #b9ae98;padding:5px 7px;font-size:7.4px;line-height:1.35;letter-spacing:.02em}
  .boxed b{display:block;font-size:12px;font-family:Georgia,serif;letter-spacing:0}
  .strap{height:21px;font-family:Georgia,serif;font-style:italic;font-size:13px;color:#3b352b;white-space:nowrap;overflow:hidden}
  .stats{height:38px;display:flex;border-top:2px solid ${INK};border-bottom:3px double ${INK}}
  .stat{flex:1;padding:3px 6px 0 8px;border-right:1px solid #c9bfa9}
  .stat:last-child{border-right:0}
  .stat b{font-family:Georgia,serif;font-size:17.5px;line-height:1}
  .stat u{text-decoration:none;font-size:6.6px;letter-spacing:.1em;text-transform:uppercase;color:${RED};margin-left:3px}
  .stat i{display:block;font-style:normal;font-size:6.9px;color:#4a4438;margin-top:2px;letter-spacing:.02em}
  .rbar{height:18px;display:flex;align-items:center;gap:0;font-size:6.9px;letter-spacing:.08em;text-transform:uppercase}
  .rbar span{display:flex;align-items:center;gap:4px;padding-right:9px}
  .rbar i{width:7px;height:7px;display:inline-block}
  .leads{height:258px;display:flex;gap:10px}
  .lead{flex:1;display:flex;flex-direction:column;border:1px solid #b9ae98;background:#fbf8f0}
  .shot{height:158px;overflow:hidden}
  .shot svg{display:block;width:100%;height:158px}
  .lead-txt{padding:4px 7px 3px;display:flex;flex-direction:column;flex:1;min-height:0}
  .kicker{font-size:6.4px;letter-spacing:.13em;text-transform:uppercase;color:#6a6152;display:flex;align-items:center;gap:4px}
  .kicker .dot{width:5px;height:5px;border-radius:50%;display:inline-block}
  .lead h2{font-family:Georgia,serif;font-size:11.9px;line-height:1.17;margin:2px 0 2px;letter-spacing:-.1px}
  .lead p{font-size:7.5px;line-height:1.3;color:#3d372c;overflow:hidden}
  .lead .src{font-size:5.8px;letter-spacing:.09em;text-transform:uppercase;color:#8a8071;margin-top:auto}
  .grid{height:320px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:6px}
  .block{border:1px solid #c9bfa9;border-left:4px solid var(--accent);background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.15));padding:0 6px 2px;display:flex;flex-direction:column;min-height:0;overflow:hidden}
  .block header{display:flex;align-items:baseline;gap:5px;background:var(--accent);color:#fdf8ee;padding:2px 5px 3px;margin:0 -6px;flex:none}
  .rname{font-family:Georgia,serif;font-size:10.4px;letter-spacing:.02em}
  .rnote{font-size:6.2px;color:#f1e9d8;opacity:.8;letter-spacing:.04em}
  .rcount{margin-left:auto;font-family:Georgia,serif;font-size:10px;color:#fdf8ee}
  .block ul{list-style:none;display:flex;flex-direction:column;flex:1;min-height:0}
  .block li{display:flex;gap:4.5px;height:33px;padding:4px 0 0;min-height:0;border-top:1px solid rgba(0,0,0,.07)}
  .block li svg{flex:none;margin-top:1px}
  .it{display:block;min-width:0}
  .it b{display:block;font-size:9.1px;line-height:1.22;font-weight:600;letter-spacing:-.02em}
  .it i{display:block;font-style:normal;font-size:5.8px;letter-spacing:.1em;text-transform:uppercase;color:#8a8071;margin-top:1px}
  .lower{height:130px;display:flex;gap:10px}
  .also{flex:1.62;background:#1d1b17;color:#f2ecdd;padding:6px 10px 5px;display:flex;flex-direction:column;min-height:0}
  .h{font-size:7.6px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;margin-bottom:3px;flex:none}
  .also .cols{display:flex;gap:12px;flex:1;min-height:0}
  .also ul{list-style:none;flex:1;min-width:0}
  .also li{display:flex;gap:4px;font-size:8.2px;line-height:1.24;padding-bottom:4.6px;min-width:0}
  .also li svg{flex:none;margin-top:2px}
  .also li span{min-width:0}
  .also li i{font-style:normal;font-size:5.6px;letter-spacing:.09em;text-transform:uppercase;color:#a89c84;margin-left:3px;white-space:nowrap}
  .dc{width:246px;border:1px solid ${RED};border-top:4px solid ${RED};background:#fbf1e6;padding:5px 8px;display:flex;flex-direction:column;min-height:0;overflow:hidden}
  .dc .h{color:${RED}}
  .dc p{font-size:6.8px;line-height:1.32;color:#3d372c;margin-bottom:3px}
  .tape{height:52px;background:#1b1a17;color:#f4efe4;display:flex;align-items:center;padding:0 8px;gap:0}
  .tick{flex:1;display:flex;flex-direction:column;line-height:1.12;border-right:1px solid #3a3630;padding-left:8px}
  .tick:first-child{padding-left:0}
  .tick:last-child{border-right:0}
  .tn{font-size:6.4px;letter-spacing:.12em;text-transform:uppercase;color:#b8b0a0}
  .tv{font-family:Georgia,serif;font-size:10.4px}
  .tc{font-size:6.4px;letter-spacing:.04em}
  .foot{height:17px;display:flex;justify-content:space-between;font-size:6px;color:#6a6152;letter-spacing:.03em}
</style></head>
<body><div id="page">
  <div class="mast"><div class="brand">THE WORLD IN ONE DAY</div>
    <div class="meta">${DAY.weekday} ${DAY.date} &nbsp;·&nbsp; ${TOTAL} stories &nbsp;·&nbsp; 6 regions</div></div>
  <div class="dateband">
    <h1>4 December <em>2026</em></h1>
    <div class="boxed"><b>${TOTAL}</b>stories filed today, in six regions, with the outlet that reported each one.</div>
  </div>
  <div class="strap">${esc(DAY.strap)}</div>
  <div class="stats">${STATS.map((s) => `<div class="stat"><b>${s.n}</b><u>${s.unit}</u><i>${esc(s.label)}</i></div>`).join('')}</div>
  <div class="rbar">${ORDER.map(
    (r, i) =>
      `<span><i style="background:${REGION_COLOUR[i]}"></i>${r} ${tally[r]}</span>`
  ).join('')}</div>
  <div class="leads">${LEADS.map(leadPanel).join('')}</div>
  <div class="grid">${REGIONS.map(regionBlock).join('')}</div>
  <div class="lower">
    <div class="also"><div class="h">Also today · reported in the last 24 hours</div>
      <div class="cols">
        <ul>${ALSO.slice(0, half).map(alsoItem).join('')}</ul>
        <ul>${ALSO.slice(half).map(alsoItem).join('')}</ul>
      </div>
    </div>
    <div class="dc"><div class="h">${DATE_CHECK.head}</div>${DATE_CHECK.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>
  </div>
  <div class="tape">${tape}</div>
  <div class="foot"><span>${esc(DAY.sources)}</span><span>make.fun · news-image-20261204</span></div>
</div>
<script>
  // Layout self-check: writes the sheet's measured height into the title so the render can assert it.
  const p = document.getElementById('page');
  const g = p.querySelector('.grid');
  document.title = 'M page=' + p.scrollHeight + ' grid=' + g.scrollHeight + ' gridContent=' + (g.scrollWidth + 'x' + g.clientHeight);
</script>
</body></html>`;

mkdirSync(join(here, '..', 'build'), { recursive: true });
const out = join(here, '..', 'build', 'page.html');
writeFileSync(out, html);
const tail = `\n${TOTAL} stories, ${LEADS.length} leads, ${REGIONS.length} region blocks, ${ALSO.length} short items\n`;
process.stdout.write(out + tail);
