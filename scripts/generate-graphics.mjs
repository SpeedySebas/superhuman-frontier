import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome or Edge executable for graphics generation.');
}

const dataset = yaml.load(fs.readFileSync(path.join(rootDir, 'data', 'categories.yaml'), 'utf8'));
const totalCount = dataset.categories.length;
const fallen = dataset.categories.filter((c) => c.status === 'fallen');
const unsolved = dataset.categories.filter((c) => c.status === 'unsolved');
const highThreats = unsolved.filter((c) => c.threat_level === 'high');
const highThreatNums = highThreats.map((c) => `#${c.canonical_number}`).join(', ');

const wave2026 = fallen.filter((c) => c.decisive_year === 2026);
const priorCount = fallen.length - wave2026.length;

function formatAsOfDate(isoDate) {
  const [year, month, day] = String(isoDate).split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (!year || !month || !day || !months[month - 1]) return String(isoDate);
  return `${months[month - 1]} ${day}, ${year}`;
}
const asOfLabel = formatAsOfDate(dataset.as_of);

const tierLabelMap = {
  direct_h2h: 'Head-to-head',
  mathematical_proof: 'Math solve',
  statistical_extrapolation: 'Stats >95%'
};

const groupCounts = [
  { key: 'Core Games', label: 'Games', desc: 'Factorio Space Age, NetHack/DCSS streaks, War in the East 2, MIT Mystery Hunt, Full-Press Diplomacy, Trackmania COTD, EVE Online' },
  { key: 'Perceptual & Forensic', label: 'Sound & Fakes', desc: 'Compressed deepfake video (CharadesDF 53.7% vs 78.4%), weird sound riddles & old photos (YearGuessr)' },
  { key: 'Subjective & Creative', label: 'Creative & Debate', desc: 'Word-capped debate, full-length novels, top-tier comedy, original songwriting, inventing new art styles' },
  { key: 'Scientific Discovery', label: 'Science', desc: 'Autonomous scientific conjecturing & unifying theory (Claude Conjectures curated by humans)' }
].map((g) => ({
  ...g,
  fallen: fallen.filter((c) => c.group === g.key).length,
  unsolved: unsolved.filter((c) => c.group === g.key).length
}));

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderWaffleTiles(small = false) {
  const size = small ? 24 : 34;
  const fontSize = small ? 10 : 12;
  const fallenTiles = fallen
    .map(
      (c) =>
        `<div style="width:${size}px;height:${size}px;background:#E3F1E9;border:1.5px solid #176846;color:#176846;font-family:Consolas,monospace;font-size:${fontSize}px;font-weight:700;display:flex;align-items:center;justify-content:center;border-radius:2px;">${String(c.canonical_number).padStart(2, '0')}</div>`
    )
    .join('');
  const unsolvedTiles = unsolved
    .map((c) => {
      const high = c.threat_level === 'high';
      const bg = high ? '#FFF3D6' : '#FCECE7';
      const border = high ? '#A65D00' : '#C9421E';
      const color = high ? '#A65D00' : '#C9421E';
      const bw = high ? '2px' : '1.5px';
      return `<div style="width:${size}px;height:${size}px;background:${bg};border:${bw} solid ${border};color:${color};font-family:Consolas,monospace;font-size:${fontSize}px;font-weight:700;display:flex;align-items:center;justify-content:center;border-radius:2px;">${String(c.canonical_number).padStart(2, '0')}</div>`;
    })
    .join('');

  return { fallenTiles, unsolvedTiles };
}

function buildOgHtml() {
  const { fallenTiles, unsolvedTiles } = renderWaffleTiles(false);
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #F6F3EB;
    color: #1A1917;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
    padding: 46px 56px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .mono { font-family: Consolas, "Courier New", monospace; }
  .serif { font-family: Georgia, "Times New Roman", serif; }
  .top-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1.5px solid #1A1917;
    padding-bottom: 14px;
    font-size: 15px;
    color: #555047;
  }
  .mid {
    display: grid;
    grid-template-columns: 0.98fr 1.12fr;
    gap: 32px;
    align-items: center;
  }
  .h1 {
    font-size: 54px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.03em;
  }
  .sub {
    margin-top: 16px;
    font-size: 20px;
    line-height: 1.45;
    color: #555047;
  }
  .groups {
    margin-top: 18px;
    font-size: 12.5px;
    color: #555047;
    line-height: 1.55;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 16px;
  }
  .map-box {
    background: #FCFBF7;
    border: 2px solid #1A1917;
    box-shadow: 5px 5px 0 #1A1917;
    padding: 20px 22px;
  }
  .map-hdr {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: #555047;
    border-bottom: 1px solid #D8D1C2;
    padding-bottom: 10px;
    margin-bottom: 14px;
  }
  .tile-sec-label {
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .grid-5 { display: grid; grid-template-columns: repeat(5, 34px); gap: 5px; }
  .grid-7 { display: grid; grid-template-columns: repeat(7, 34px); gap: 5px; }
  .footer {
    border-top: 1px solid #D8D1C2;
    padding-top: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 15px;
    color: #555047;
  }
  .cta {
    background: #C9421E;
    color: #FFFFFF;
    border: 1.5px solid #1A1917;
    box-shadow: 3px 3px 0 #1A1917;
    padding: 8px 16px;
    font-weight: 700;
    font-size: 14px;
  }
</style>
</head>
<body>
  <div class="mono top-meta">
    <span><strong style="color:#1A1917;">Superhuman Frontier</strong> · ${totalCount} categories tracked</span>
    <span>Snapshot: ${escapeHtml(asOfLabel)}</span>
  </div>

  <div class="mid">
    <div>
      <div class="serif h1">
        <div style="color:#176846;">${fallen.length} Fallen.</div>
        <div style="color:#C9421E;">${unsolved.length} Still Human.</div>
      </div>
      <div class="sub">
        Where autonomous AI beats the best human on Earth, and where top humans still win.
        No average-human benchmarks or memory-reading shortcuts.
      </div>
      <div class="mono groups">
        ${groupCounts
          .map(
            (g) =>
              `<span><strong style="color:#1A1917;">${escapeHtml(g.label)}:</strong> <span style="color:#176846;">${g.fallen}F</span> · <span style="color:#C9421E;">${g.unsolved}H</span></span>`
          )
          .join('')}
      </div>
    </div>

    <div class="map-box">
      <div class="mono map-hdr">
        <span style="color:#1A1917;font-weight:700;">The ${totalCount}-Tile Scoreboard</span>
        <span>Amber = Close Call (${escapeHtml(highThreatNums)})</span>
      </div>
      <div style="display:flex;gap:22px;align-items:flex-start;">
        <div>
          <div class="mono tile-sec-label" style="color:#176846;">Fallen (${fallen.length})</div>
          <div class="grid-5">${fallenTiles}</div>
        </div>
        <div>
          <div class="mono tile-sec-label" style="color:#C9421E;">Still Human (${unsolved.length})</div>
          <div class="grid-7">${unsolvedTiles}</div>
        </div>
      </div>
    </div>
  </div>

  <div class="mono footer">
    <span>speedysebas.github.io/superhuman-frontier</span>
    <span class="cta">Prove Us Wrong -&gt;</span>
  </div>
</body>
</html>`;
}

function buildScoreboardHtml() {
  const { fallenTiles, unsolvedTiles } = renderWaffleTiles(true);
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1600px;
    height: 900px;
    background: #F6F3EB;
    color: #1A1917;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
    padding: 28px 46px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .mono { font-family: Consolas, "Courier New", monospace; }
  .serif { font-family: Georgia, "Times New Roman", serif; }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-bottom: 2px solid #1A1917;
    padding-bottom: 12px;
  }
  .h1 {
    font-size: 46px;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.02;
    margin-top: 4px;
  }
  .note-box {
    border: 1.5px solid #1A1917;
    background: #FCFBF7;
    padding: 8px 14px;
    font-size: 13px;
    color: #1A1917;
    box-shadow: 3px 3px 0 #1A1917;
  }
  .cols {
    display: grid;
    grid-template-columns: 1fr 1.12fr;
    gap: 24px;
    margin-top: 16px;
    flex: 1;
    min-height: 0;
  }
  .sheet {
    background: #FCFBF7;
    border: 1.5px solid #1A1917;
    padding: 16px 22px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .sec-hdr {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 1.5px solid #1A1917;
    padding-bottom: 8px;
  }
  .row-item {
    border-bottom: 1px solid #D8D1C2;
    padding: 5.5px 0;
  }
  .row-item:last-child { border-bottom: 0; }
  .threat-item {
    background: #FFF3D6;
    border: 1.5px solid #A65D00;
    padding: 10px 14px;
    margin-top: 10px;
  }
  .mini-cols {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-top: 14px;
    border-top: 1px solid #D8D1C2;
    padding-top: 12px;
  }
  .footer {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1.5px solid #1A1917;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    color: #555047;
  }
</style>
</head>
<body>
  <div class="top">
    <div>
      <div class="mono" style="font-size:14px;color:#555047;">
        Superhuman Frontier · Snapshot ${escapeHtml(asOfLabel)} · ${totalCount} Categories
      </div>
      <div class="serif h1">
        <span style="color:#176846;">${fallen.length} Fallen.</span>
        <span style="color:#C9421E;margin-left:14px;">${unsolved.length} Still Human.</span>
      </div>
    </div>
    <div class="mono note-box">
      World-#1 bar · Head-to-head, math, or &gt;95% ladder stats · Fair rules
    </div>
  </div>

  <div class="cols">
    <!-- Left Column: Fallen + 2026 wave -->
    <div class="sheet">
      <div>
        <div class="sec-hdr">
          <span class="serif" style="font-size:22px;font-weight:700;color:#176846;">The 2026 Fallen Wave (${wave2026.length})</span>
          <span class="mono" style="font-size:12px;color:#555047;">+${priorCount} earlier (1994-2025)</span>
        </div>

        <div style="margin-top:4px;">
          ${wave2026
            .map(
              (c) => `
            <div class="row-item">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
                <span style="font-size:12.5px;font-weight:700;color:#1A1917;">#${String(c.canonical_number).padStart(2, '0')} ${escapeHtml(c.name)}</span>
                <span class="mono" style="font-size:10.5px;color:#176846;white-space:nowrap;">${escapeHtml(tierLabelMap[c.proof_tier] || c.proof_tier)}</span>
              </div>
              <div style="font-size:11px;color:#555047;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(c.flagship_agent)}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div style="background:#EDE8DC;border:1px solid #D8D1C2;padding:9px 12px;margin-top:8px;">
        <div class="mono" style="font-size:11px;font-weight:700;color:#176846;">1994-2025 ALSO FALLEN (${priorCount})</div>
        <div style="font-size:11.5px;color:#1A1917;margin-top:3px;line-height:1.35;">
          Chess, Go, Checkers, Othello, Shogi · Backgammon · Poker (incl. 1999 RPS footnote) · Bridge declarer play · 17-hero Dota 2 · GT Sophy &amp; Swift drones · Atari 57 · Jeopardy! &amp; trivia · Scrabble &amp; grid solvers · ESC-50 sound sorting
        </div>
      </div>
    </div>

    <!-- Right Column: Still Human + tile map + High-threat near misses -->
    <div class="sheet">
      <div>
        <div class="sec-hdr">
          <span class="serif" style="font-size:22px;font-weight:700;color:#C9421E;">Still Human (${unsolved.length}) &amp; Close Calls</span>
          <span class="mono" style="font-size:12px;color:#555047;">${totalCount}-tile map below</span>
        </div>

        ${highThreats
          .map(
            (c) => `
          <div class="threat-item">
            <div class="mono" style="font-size:11.5px;font-weight:700;color:#A65D00;">
              CLOSE CALL · STILL HUMAN #${String(c.canonical_number).padStart(2, '0')}
            </div>
            <div style="font-size:16px;font-weight:700;color:#1A1917;margin-top:2px;">${escapeHtml(c.name)}</div>
            <div style="font-size:12.5px;color:#555047;margin-top:3px;line-height:1.35;">
              <strong style="color:#1A1917;">${escapeHtml(c.closest_challenger.name)}:</strong> ${escapeHtml(c.closest_challenger.why_falls_short)}
            </div>
          </div>`
          )
          .join('')}

        <div class="mini-cols">
          ${groupCounts
            .map(
              (g) => `
          <div>
            <div class="mono" style="font-size:11px;font-weight:700;color:#C9421E;">${escapeHtml(g.label.toUpperCase())} (${g.unsolved})</div>
            <div style="font-size:11.5px;color:#555047;margin-top:4px;line-height:1.35;">
              ${escapeHtml(g.desc)}
            </div>
          </div>`
            )
            .join('')}
        </div>
        <div style="background:#EDE8DC;border:1px solid #D8D1C2;padding:9px 12px;margin-top:14px;font-size:11.5px;color:#555047;line-height:1.4;">
          <strong style="color:#1A1917;">Carve-outs keep it honest:</strong>
          Ataraxos (Stratego) doesn't cross off 3D detective games. Darmok (Times Cryptics) doesn't cross off MIT Mystery Hunt. The Rogue AI (150-card Cyberpunk) &amp; Pokémon Showdown bots don't cross off Magic: The Gathering.
        </div>
      </div>

      <div style="border-top:1px solid #D8D1C2;padding-top:12px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:14px;">
        <div>
          <div class="mono" style="font-size:11px;color:#176846;font-weight:700;margin-bottom:5px;">FALLEN (${fallen.length})</div>
          <div style="display:grid;grid-template-columns:repeat(10,24px);gap:4px;">${fallenTiles}</div>
        </div>
        <div>
          <div class="mono" style="font-size:11px;color:#C9421E;font-weight:700;margin-bottom:5px;">STILL HUMAN (${unsolved.length})</div>
          <div style="display:grid;grid-template-columns:repeat(14,24px);gap:4px;">${unsolvedTiles}</div>
        </div>
      </div>
    </div>
  </div>

  <div class="mono footer">
    <span>Scoreboard: https://speedysebas.github.io/superhuman-frontier/</span>
    <span>Repo &amp; PRs: https://github.com/SpeedySebas/superhuman-frontier</span>
    <span style="color:#C9421E;font-weight:700;">Prove Us Wrong -&gt;</span>
  </div>
</body>
</html>`;
}

async function run() {
  const executablePath = findBrowserExecutable();
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
  });

  try {
    const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await ogPage.setContent(buildOgHtml(), { waitUntil: 'load' });
    await ogPage.screenshot({ path: path.join(rootDir, 'public', 'og-image.png'), type: 'png' });
    await ogPage.close();

    fs.mkdirSync(path.join(rootDir, 'launch-kit'), { recursive: true });
    const sbPage = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
    await sbPage.setContent(buildScoreboardHtml(), { waitUntil: 'load' });
    await sbPage.screenshot({
      path: path.join(rootDir, 'launch-kit', 'scoreboard-graphic.png'),
      type: 'png'
    });
    await sbPage.close();

    console.log('Generated public/og-image.png (1200x630) and launch-kit/scoreboard-graphic.png (1600x900).');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
