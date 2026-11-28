// Brasil em Números — hash-routed single-page atlas. No network requests:
// every figure comes from data.js, every chart is drawn on canvas.
import { CHECKED, KEY, GDP_GROWTH, GDP_LEVEL, SECTORS, REGIONS, STATES, CITIES, RELEASES, SOCIETY, SOURCES, fmt, fmtM } from './data.js';

const view = document.getElementById('view');
const GREEN = '#0a6b3c', GREEN_D = '#074d2b', YELLOW = '#e9b800', RED = '#b3261e', GREY = '#9db3a5';
const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

document.getElementById('ticker').innerHTML =
  '<b>Latest:</b> Unemployment 5.4% in the quarter ended October 2025 — lowest since 2012 · Life expectancy 76.6 years in 2024 · GDP +0.1% in Q3 2025 &nbsp;·&nbsp; All figures checked ' + CHECKED + '.';
document.getElementById('checked-date').textContent = CHECKED;

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function kpiCard(k) {
  return `<article class="kpi"><div class="k-label">${esc(k.label)}</div><div class="k-value">${esc(k.value)}</div><div class="k-sub">${esc(k.sub)}</div><div class="k-change ${k.good ? 'up' : 'warn'}">${esc(k.change)}</div></article>`;
}
function srcLine(t) { return `<p class="src">Source: ${esc(t)}</p>`; }

// ---- canvas helpers ----
function setupCanvas(cv, w, h) {
  cv.width = w * dpr; cv.height = h * dpr;
  cv.style.height = h + 'px';
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); return ctx;
}
function barChart(cv, data, { fmtY, colorPos = GREEN, colorNeg = RED, unit = '' } = {}) {
  const W = cv.clientWidth || 640, H = 300, padL = 46, padB = 28, padT = 12, padR = 8;
  const ctx = setupCanvas(cv, W, H);
  const max = Math.max(...data.map(d => Math.abs(d.v)), 1) * 1.15;
  const zeroY = H - padB - (H - padB - padT) / 2;
  const bw = (W - padL - padR) / data.length;
  ctx.font = '12px sans-serif'; ctx.fillStyle = '#5b6b60'; ctx.strokeStyle = '#dfe7e1'; ctx.textAlign = 'right';
  for (const g of [-4, -2, 0, 2, 4]) {
    const y = zeroY - (g / max) * ((H - padB - padT) / 2);
    if (y < padT - 2 || y > H - padB + 2) continue;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
    ctx.fillText((g > 0 ? '+' : '') + g + unit, padL - 8, y + 4);
  }
  ctx.strokeStyle = '#16211a'; ctx.beginPath(); ctx.moveTo(padL, zeroY); ctx.lineTo(W - padR, zeroY); ctx.stroke();
  ctx.textAlign = 'center';
  data.forEach((d, i) => {
    const x = padL + i * bw + bw / 2, hgt = Math.abs(d.v) / max * ((H - padB - padT) / 2);
    ctx.fillStyle = d.v >= 0 ? colorPos : colorNeg;
    const y = d.v >= 0 ? zeroY - hgt : zeroY;
    ctx.fillRect(x - Math.min(22, bw * 0.32), y, Math.min(44, bw * 0.64), Math.max(1, hgt));
    ctx.fillStyle = '#16211a'; ctx.font = 'bold 12px sans-serif';
    ctx.fillText((d.v > 0 ? '+' : '') + d.v.toFixed(1) + unit, x, d.v >= 0 ? y - 6 : y + hgt + 14);
    ctx.fillStyle = '#5b6b60'; ctx.font = '12px sans-serif';
    ctx.fillText(String(d.year), x, H - 8);
  });
}
function hbarChart(cv, rows, { value, max, format, color = GREEN } = {}) {
  const W = cv.clientWidth || 640, rowH = 34, H = rows.length * rowH + 16;
  const ctx = setupCanvas(cv, W, H);
  ctx.font = '13px sans-serif';
  rows.forEach((r, i) => {
    const y = 10 + i * rowH;
    ctx.fillStyle = '#16211a'; ctx.textAlign = 'left';
    ctx.fillText(r.name, 0, y + 13);
    const bx = 150, bw = W - 150 - 90;
    ctx.fillStyle = '#e3ece6'; ctx.fillRect(bx, y + 2, bw, 14);
    ctx.fillStyle = color; ctx.fillRect(bx, y + 2, Math.max(2, bw * value(r) / max), 14);
    ctx.fillStyle = '#16211a'; ctx.textAlign = 'right';
    ctx.fillText(format(r), W, y + 13);
  });
}
function donut(cv, parts) {
  const W = cv.clientWidth || 300, H = 260, cx = W / 2, cy = 108, R = 84, r = 54;
  const ctx = setupCanvas(cv, W, H);
  const colors = [GREEN, '#2f9e5f', YELLOW];
  let a = -Math.PI / 2;
  parts.forEach((p, i) => {
    const sweep = (p.v / 100) * Math.PI * 2;
    ctx.beginPath(); ctx.fillStyle = colors[i % colors.length];
    ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a, a + sweep); ctx.closePath(); ctx.fill();
    a += sweep;
  });
  ctx.beginPath(); ctx.fillStyle = '#fff'; ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#16211a'; ctx.textAlign = 'center'; ctx.font = 'bold 20px sans-serif';
  ctx.fillText('100%', cx, cy - 2); ctx.font = '12px sans-serif'; ctx.fillStyle = '#5b6b60';
  ctx.fillText('of workers', cx, cy + 16);
  // Legend in one centred row below the ring, so nothing is clipped.
  ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
  const items = parts.map((p, i) => ({ color: colors[i % colors.length], text: p.name + ' ' + p.v.toFixed(1) + '%' }));
  const widths = items.map(it => ctx.measureText(it.text).width + 22);
  let x = (W - widths.reduce((a, b) => a + b, 0) - 24) / 2;
  const y = H - 18;
  items.forEach((it, i) => {
    ctx.fillStyle = it.color; ctx.fillRect(x, y - 11, 12, 12);
    ctx.fillStyle = '#16211a'; ctx.fillText(it.text, x + 16, y);
    x += widths[i] + 8;
  });
}

// ---- pages ----
function pageOverview() {
  return `
  <section class="hero">
    <p class="eyebrow">República Federativa do Brasil · Federal Republic of Brazil</p>
    <h1>Brazil, counted carefully.</h1>
    <p class="lede">213 million people, 27 states, one economy of $2.28 trillion. This atlas puts Brazil's official statistics in one place — population, the economy, the states, work and wellbeing — with every figure sourced, dated and checkable.</p>
  </section>
  <div class="grid kpis">${KEY.map(kpiCard).join('')}</div>
  <section class="block">
    <div class="grid cols-2">
      <article class="card">
        <h2>GDP growth, 2015–2025</h2>
        <p class="small">Real change, % a year. Two recessions, a pandemic crash, then five straight years of growth.</p>
        <canvas class="chart" id="ch-growth" height="300" role="img" aria-label="Bar chart of Brazil's real GDP growth 2015 to 2025"></canvas>
        ${srcLine('World Bank, World Development Indicators — GDP growth (annual %).')}
      </article>
      <article class="card">
        <h2>Where Brazilians work</h2>
        <p class="small">Share of all workers by sector. Services dominate; farming employs few but feeds the export boom.</p>
        <canvas class="chart" id="ch-sectors" height="260" role="img" aria-label="Donut chart of employment by sector"></canvas>
        ${srcLine('ILOSTAT, 2024, via the Destatis Statistical Country Profile: Brazil.')}
      </article>
    </div>
  </section>
  <section class="block">
    <div class="grid cols-2">
      <article class="card">
        <h2>Population by region</h2>
        <p class="small">Millions of people, 2022 Census. The Southeast alone holds more people than most countries.</p>
        <canvas class="chart" id="ch-regions" role="img" aria-label="Bar chart of population by region"></canvas>
        ${srcLine('IBGE Census 2022. Regions sum to 203.08 million.')}
      </article>
      <article class="card">
        <h2>Latest releases</h2>
        <p class="small">What the statistics office has just published.</p>
        ${RELEASES.map(r => `<div class="release"><time>${esc(r.date)}</time><div><strong>${esc(r.title)}</strong><br><span class="small">${esc(r.source)}</span></div></div>`).join('')}
      </article>
    </div>
  </section>
  <div class="callout"><p><strong>Start exploring:</strong> see the <a href="#/population">people</a>, browse all <a href="#/states">27 states</a>, check the <a href="#/economy">economy</a>, or read how every number is <a href="#/sources">sourced</a>.</p></div>`;
}

function pagePopulation() {
  return `
  <section class="hero">
    <p class="eyebrow">Population</p>
    <h1>213.4 million Brazilians.</h1>
    <p class="lede">The world's seventh-largest population, spread over 8.5 million km² — but half of it lives in just three states. Brazil is still growing, more slowly every year, and ageing fast.</p>
  </section>
  <div class="grid kpis">
    ${kpiCard({ label: 'Population', value: '213.4m', sub: 'IBGE estimate, 1 July 2025', change: '+0.4% a year', good: true })}
    ${kpiCard({ label: 'Density', value: '25.4 /km²', sub: 'People per km² of land, 2024', change: '181st of 216 countries', good: true })}
    ${kpiCard({ label: 'Life expectancy', value: '76.6 yrs', sub: 'IBGE Complete Life Tables, 2024', change: 'Women 79.1 · Men 73.0', good: true })}
    ${kpiCard({ label: 'Fertility', value: '1.61', sub: 'Births per woman, 2024 · World Bank', change: 'Below replacement since 2005', good: false })}
  </div>
  <section class="block"><div class="grid cols-2">
    <article class="card">
      <h2>Population by region</h2>
      <p class="small">Use the buttons to switch between people and share of the country.</p>
      <div class="seg" role="group" aria-label="Region chart metric">
        <button class="btn" id="rg-pop" aria-pressed="true">Millions of people</button>
        <button class="btn ghost" id="rg-share" aria-pressed="false">Share of Brazil</button>
      </div>
      <canvas class="chart" id="ch-regions2" role="img" aria-label="Bar chart of population by region"></canvas>
      ${srcLine('IBGE Census 2022.')}
    </article>
    <article class="card">
      <h2>Largest cities</h2>
      <p class="small">Municipalities by resident population — the city itself, not the metro area.</p>
      <table><thead><tr><th>City</th><th>State</th><th class="num">Population</th></tr></thead><tbody>
      ${CITIES.map(c => `<tr><td><strong>${esc(c.name)}</strong><br><span class="small">${esc(c.note)}</span></td><td>${esc(c.state)}</td><td class="num">${fmt(c.pop)}</td></tr>`).join('')}
      </tbody></table>
      ${srcLine('IBGE population estimates, 1 July 2025.')}
      <div class="callout"><p><strong>Ageing:</strong> the population aged 60 and over rose from 22 million in 2012 to 34.1 million in 2024 — a 53% increase in twelve years (IBGE).</p></div>
    </article>
  </div></section>`;
}

let stateSel = { q: '', region: 'All', sort: 'pop-desc', picked: null };
function statesFiltered() {
  let list = STATES.filter(s =>
    (stateSel.region === 'All' || s.region === stateSel.region) &&
    (s.name + ' ' + s.uf + ' ' + s.capital).toLowerCase().includes(stateSel.q.toLowerCase()));
  const by = {
    'pop-desc': (a, b) => b.pop - a.pop, 'pop-asc': (a, b) => a.pop - b.pop,
    'name': (a, b) => a.name.localeCompare(b.name),
    'density-desc': (a, b) => (b.pop / b.area) - (a.pop / a.area),
    'area-desc': (a, b) => b.area - a.area,
  }[stateSel.sort];
  return list.sort(by);
}
function statesTableHTML() {
  const list = statesFiltered();
  const maxPop = Math.max(...STATES.map(s => s.pop));
  return `<table><thead><tr><th>State</th><th>Capital</th><th>Region</th><th class="num">Population</th><th class="num">Area km²</th><th class="num">Density</th></tr></thead><tbody>
  ${list.map(s => `<tr class="clickable ${stateSel.picked === s.uf ? 'selected' : ''}" data-uf="${s.uf}" tabindex="0">
    <td><strong>${esc(s.name)}</strong> <span class="pill">${esc(s.uf)}</span></td>
    <td>${esc(s.capital)}</td><td>${esc(s.region)}</td>
    <td class="num">${fmt(s.pop)}<div class="bar"><i style="width:${Math.round(s.pop / maxPop * 100)}%"></i></div></td>
    <td class="num">${fmt(s.area)}</td><td class="num">${(s.pop / s.area).toFixed(1)}</td></tr>`).join('') || '<tr><td colspan="6">No state matches that search.</td></tr>'}
  </tbody></table><p class="small">${list.length} of 27 federative units shown. Population: IBGE Census 2022. Click a row for the state in full.</p>`;
}
function stateDetailHTML(s) {
  const share = (s.pop / 203080756 * 100).toFixed(2);
  return `<div class="detail" id="state-detail">
    <h3>${esc(s.name)} (${esc(s.uf)})</h3>
    <div class="stat-row">
      <div><div class="v">${fmt(s.pop)}</div><div class="l">People · Census 2022</div></div>
      <div><div class="v">${fmt(s.area)} km²</div><div class="l">Area</div></div>
      <div><div class="v">${(s.pop / s.area).toFixed(1)} /km²</div><div class="l">Density</div></div>
      <div><div class="v">${share}%</div><div class="l">Of Brazil's people</div></div>
      ${s.gdpShare ? `<div><div class="v">${s.gdpShare}%</div><div class="l">Of Brazil's GDP · 2023</div></div>` : ''}
    </div>
    <p>Capital <strong>${esc(s.capital)}</strong>, in the <strong>${esc(s.region)}</strong> region. ${s.gdpBrl ? `Its economy produced R$${fmt(s.gdpBrl)} billion in 2023 (IBGE Regional Accounts).` : 'Its economy is counted in the IBGE Regional Accounts with the other states of its region.'} The 2025 population estimate for ${esc(s.name)} is higher than the 2022 census figure shown here — IBGE publishes fresh estimates every year.</p>
    <p class="small">Source: IBGE Census 2022; IBGE Regional Accounts 2023.</p>
  </div>`;
}
function pageStates() {
  const regions = ['All', 'North', 'Northeast', 'Central-West', 'Southeast', 'South'];
  return `
  <section class="hero">
    <p class="eyebrow">States · Unidades da Federação</p>
    <h1>27 states, one country.</h1>
    <p class="lede">From São Paulo's 44 million people to Roraima's 637 thousand. Search, filter and sort the whole federation — then click any state for its full profile.</p>
  </section>
  <div class="toolbar">
    <input type="search" id="st-q" placeholder="Search a state or capital…" value="${esc(stateSel.q)}" aria-label="Search states">
    <select id="st-region" aria-label="Filter by region">${regions.map(r => `<option ${stateSel.region === r ? 'selected' : ''}>${r}</option>`).join('')}</select>
    <select id="st-sort" aria-label="Sort states">
      <option value="pop-desc" ${stateSel.sort === 'pop-desc' ? 'selected' : ''}>Largest first</option>
      <option value="pop-asc" ${stateSel.sort === 'pop-asc' ? 'selected' : ''}>Smallest first</option>
      <option value="name" ${stateSel.sort === 'name' ? 'selected' : ''}>Name A–Z</option>
      <option value="density-desc" ${stateSel.sort === 'density-desc' ? 'selected' : ''}>Densest first</option>
      <option value="area-desc" ${stateSel.sort === 'area-desc' ? 'selected' : ''}>Largest area first</option>
    </select>
  </div>
  <div class="card"><div id="st-table">${statesTableHTML()}</div>
  <div id="st-detail">${stateSel.picked ? stateDetailHTML(STATES.find(s => s.uf === stateSel.picked)) : '<p class="small" style="margin-top:14px">Tip: click any row — for example São Paulo, the richest and most populous state — to see it in full.</p>'}</div></div>`;
}

function pageEconomy() {
  return `
  <section class="hero">
    <p class="eyebrow">Economy</p>
    <h1>A $2.28 trillion economy, growing again.</h1>
    <p class="lede">Five straight years of growth after the pandemic crash — 2.3% in 2025 — with unemployment at its lowest since 2012 and a record grain harvest. The constraint is prices: inflation is running at 5.0%, above target.</p>
  </section>
  <div class="grid kpis">
    ${kpiCard({ label: 'GDP', value: '$2.28tn', sub: 'World Bank, 2025 · current US$', change: '+4.3% on 2024 in dollars', good: true })}
    ${kpiCard({ label: 'GDP growth', value: '+2.3%', sub: 'Real, 2025 · 5th straight year up', change: '2024: +3.4% · 2023: +3.2%', good: true })}
    ${kpiCard({ label: 'Inflation (IPCA)', value: '5.0%', sub: 'Consumer prices, 2025', change: 'Target centre 3.0%', good: false })}
    ${kpiCard({ label: 'Unemployment', value: '5.6%', sub: 'IBGE PNAD Contínua, Q3 2025', change: '5.4% in the quarter to Oct 2025', good: true })}
  </div>
  <section class="block"><div class="grid cols-2">
    <article class="card">
      <h2>Growth or size?</h2>
      <p class="small">Switch the chart: yearly growth in percent, or the economy's total size in dollars.</p>
      <div class="seg" role="group" aria-label="GDP chart metric">
        <button class="btn" id="gdp-growth-btn" aria-pressed="true">Growth %</button>
        <button class="btn ghost" id="gdp-level-btn" aria-pressed="false">GDP, $bn</button>
      </div>
      <canvas class="chart" id="ch-gdp" height="300" role="img" aria-label="Chart of Brazil's GDP"></canvas>
      <p class="src" id="gdp-src">Source: World Bank, World Development Indicators — GDP growth (annual %).</p>
    </article>
    <article class="card">
      <h2>Where the money is made</h2>
      <p class="small">Three states hold over half the economy. São Paulo alone is 31.5% of national GDP.</p>
      <table><thead><tr><th>State</th><th class="num">GDP, R$ bn</th><th class="num">Share</th></tr></thead><tbody>
      <tr><td><strong>São Paulo</strong></td><td class="num">3,444.8</td><td class="num">31.5%</td></tr>
      <tr><td><strong>Rio de Janeiro</strong></td><td class="num">1,172.9</td><td class="num">10.7%</td></tr>
      <tr><td><strong>Minas Gerais</strong></td><td class="num">972.0</td><td class="num">8.9%</td></tr>
      <tr><td><strong>Espírito Santo</strong></td><td class="num">209.8</td><td class="num">1.9%</td></tr>
      </tbody></table>
      ${srcLine('IBGE Regional Accounts, 2023. The Southeast region as a whole is 53% of GDP; the North is 5.8%.')}
      <div class="callout"><p><strong>Record harvest:</strong> grain production reached 346.1 million tonnes in 2025, up 18.2% on 2024 (IBGE LSPA).</p></div>
    </article>
  </div></section>`;
}

function pageSociety() {
  return `
  <section class="hero">
    <p class="eyebrow">Society &amp; wellbeing</p>
    <h1>Living longer, learning more.</h1>
    <p class="lede">Life expectancy is 76.6 years, 8.6 million people left poverty in a single year, and four in five Brazilians are online. The strain is demographic: births are below replacement and the over-60s are the fastest-growing group.</p>
  </section>
  <div class="grid cols-3">
    ${SOCIETY.map(s => `<article class="card"><div class="k-label" style="font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)">${esc(s.label)}</div><div class="k-value" style="font-size:32px;font-weight:800;margin:4px 0 2px">${esc(s.value)} <span style="font-size:16px;color:var(--muted)">${esc(s.unit)}</span></div><p class="small">${esc(s.note)}</p><p class="src">Source: ${esc(s.source)}</p></article>`).join('')}
  </div>
  <section class="block"><article class="card">
    <h2>Human Development Index: 0.786</h2>
    <p>Brazil sits in UNDP's "high human development" group (2023), ranked 89th of 193 countries. The index blends life expectancy, schooling and income — and all three moved the right way in the latest release. The gap to the very-high group is mostly income: GDP per capita (PPP) is about $20,000, roughly half the level of the richest Latin American economies.</p>
    <p class="small">Source: UNDP Human Development Report 2023/24; World Bank 2025.</p>
  </article></section>
  <div class="callout warn"><p><strong>Read it straight:</strong> the 5.6% unemployment rate is the IBGE's own survey (PNAD Contínua). The World Bank's modelled estimate for the same year is 6.0% — different methods, not a mistake. This site always names which one it is showing.</p></div>`;
}

function pageSources() {
  return `
  <section class="hero">
    <p class="eyebrow">Sources &amp; methods</p>
    <h1>Where every number comes from.</h1>
    <p class="lede">A statistics site is only as good as its sources. Every figure on this site was checked on ${esc(CHECKED)} against the publisher below. Years are shown with the figure, everywhere.</p>
  </section>
  <section class="block"><article class="card">
    <table><thead><tr><th>Figures</th><th>Publisher</th><th>Year</th><th>Reference</th></tr></thead><tbody>
    ${SOURCES.map(s => `<tr><td>${esc(s.fig)}</td><td><strong>${esc(s.pub)}</strong></td><td>${esc(s.year)}</td><td>${esc(s.link)}</td></tr>`).join('')}
    </tbody></table>
  </article></section>
  <section class="block"><div class="grid cols-2">
    <article class="card"><h2>How figures were chosen</h2><ul class="tight">
      <li>Newest official release wins; older series are shown only as history, labelled by year.</li>
      <li>Where two reputable sources disagree (for example unemployment: IBGE survey 5.6% vs World Bank modelled 6.0%), the site shows the national source and names the other.</li>
      <li>State populations are the 2022 Census; the 2025 IBGE estimates are higher and are named where used.</li>
      <li>Nothing is forecast. The 2026 GDP figure in some tables elsewhere is an IMF estimate — this site does not use it.</li>
    </ul></article>
    <article class="card"><h2>What this site is not</h2><ul class="tight">
      <li>Not IBGE, not the government, not the World Bank. An independent atlas that cites them.</li>
      <li>No data leaves your browser: the site runs entirely from its own files, with no network requests.</li>
      <li>Design, text and charts are original. No other site's brand, text or images are copied.</li>
    </ul></article>
  </div></section>`;
}

// ---- router ----
const routes = { '/': pageOverview, '/population': pagePopulation, '/states': pageStates, '/economy': pageEconomy, '/society': pageSociety, '/sources': pageSources };
function drawOverviewCharts() {
  const g = document.getElementById('ch-growth'); if (g) barChart(g, GDP_GROWTH, { unit: '%' });
  const s = document.getElementById('ch-sectors'); if (s) donut(s, SECTORS);
  const r = document.getElementById('ch-regions'); if (r) hbarChart(r, REGIONS, { value: x => x.v, max: 90, format: x => x.v.toFixed(2) + 'm' });
}
function drawPopCharts(mode) {
  const cv = document.getElementById('ch-regions2'); if (!cv) return;
  if (mode === 'share') hbarChart(cv, REGIONS, { value: x => x.v / 203.08 * 100, max: 45, format: x => (x.v / 203.08 * 100).toFixed(1) + '%' });
  else hbarChart(cv, REGIONS, { value: x => x.v, max: 90, format: x => x.v.toFixed(2) + 'm' });
}
function render() {
  const hash = (location.hash || '#/').slice(1) || '/';
  const page = routes[hash] || routes['/'];
  view.innerHTML = page();
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + (routes[hash] ? hash : '/')));
  window.scrollTo(0, 0);
  if (hash === '/' || hash === '') drawOverviewCharts();
  if (hash === '/population') {
    drawPopCharts('pop');
    const bp = document.getElementById('rg-pop'), bs = document.getElementById('rg-share');
    bp.onclick = () => { bp.setAttribute('aria-pressed', 'true'); bs.setAttribute('aria-pressed', 'false'); bp.className = 'btn'; bs.className = 'btn ghost'; drawPopCharts('pop'); };
    bs.onclick = () => { bs.setAttribute('aria-pressed', 'true'); bp.setAttribute('aria-pressed', 'false'); bs.className = 'btn'; bp.className = 'btn ghost'; drawPopCharts('share'); };
  }
  if (hash === '/states') bindStates();
  if (hash === '/economy') {
    const cv = document.getElementById('ch-gdp');
    const draw = (mode) => {
      if (mode === 'level') barChart(cv, GDP_LEVEL.map(d => ({ year: d.year, v: d.v / 1000 })), { unit: '', colorPos: '#2f9e5f' });
      else barChart(cv, GDP_GROWTH, { unit: '%' });
      document.getElementById('gdp-src').textContent = mode === 'level'
        ? 'Source: World Bank, World Development Indicators — GDP (current US$), shown in $ trillions.'
        : 'Source: World Bank, World Development Indicators — GDP growth (annual %).';
    };
    draw('growth');
    const bg = document.getElementById('gdp-growth-btn'), bl = document.getElementById('gdp-level-btn');
    bg.onclick = () => { bg.setAttribute('aria-pressed', 'true'); bl.setAttribute('aria-pressed', 'false'); bg.className = 'btn'; bl.className = 'btn ghost'; draw('growth'); };
    bl.onclick = () => { bl.setAttribute('aria-pressed', 'true'); bg.setAttribute('aria-pressed', 'false'); bl.className = 'btn'; bg.className = 'btn ghost'; draw('level'); };
  }
}
function bindStates() {
  const q = document.getElementById('st-q'), rg = document.getElementById('st-region'), so = document.getElementById('st-sort');
  const refresh = () => {
    document.getElementById('st-table').innerHTML = statesTableHTML();
    document.querySelectorAll('#st-table tr[data-uf]').forEach(tr => {
      tr.onclick = () => pick(tr.dataset.uf);
      tr.onkeydown = (e) => { if (e.key === 'Enter') pick(tr.dataset.uf); };
    });
  };
  const pick = (uf) => {
    stateSel.picked = uf;
    document.getElementById('st-detail').innerHTML = stateDetailHTML(STATES.find(s => s.uf === uf));
    refresh();
    document.getElementById('state-detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  q.oninput = () => { stateSel.q = q.value; refresh(); };
  rg.onchange = () => { stateSel.region = rg.value; refresh(); };
  so.onchange = () => { stateSel.sort = so.value; refresh(); };
  refresh();
}
window.addEventListener('hashchange', render);
render();
