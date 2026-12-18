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
const fallen = dataset.categories.filter((c) => c.status === 'fallen');
const unsolved = dataset.categories.filter((c) => c.status === 'unsolved');
const highThreats = unsolved.filter((c) => c.threat_level === 'high');

const wave2026 = fallen.filter((c) => c.decisive_year === 2026);
const priorCount = fallen.length - wave2026.length;

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderWaffleTiles(small = false) {
  const size = small ? 28 : 34;
  const fontSize = small ? 11 : 12;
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
    margin-top: 20px;
    font-size: 13px;
    color: #555047;
    line-height: 1.5;
    white-space: nowrap;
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
  .grid-6 { display: grid; grid-template-columns: repeat(6, 34px); gap: 5px; }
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
    <span><strong style="color:#1A1917;">superhuman frontier</strong> · 44 categories tracked</span>
    <span>snapshot: dec 17, 2026</span>
  </div>

  <div class="mid">
    <div>
      <div class="serif h1">
        <div style="color:#176846;">${fallen.length} fallen.</div>
        <div style="color:#C9421E;">${unsolved.length} still human.</div>
      </div>
      <div class="sub">
        Where autonomous AI beats the best human on earth, and where top humans still win.
        No average-human benchmarks or memory-reading shortcuts.
      </div>
      <div class="mono groups">
        games: 14 / 19 &nbsp;·&nbsp; sound &amp; fakes: 3 / 2 &nbsp;·&nbsp; writing, art &amp; debate: 1 / 5
      </div>
    </div>

    <div class="map-box">
      <div class="mono map-hdr">
        <span style="color:#1A1917;font-weight:700;">the 44-tile scoreboard</span>
        <span>amber = close call (#12, #14)</span>
      </div>
      <div style="display:flex;gap:20px;align-items:flex-start;">
        <div>
          <div class="mono tile-sec-label" style="color:#176846;">fallen (${fallen.length})</div>
          <div class="grid-6">${fallenTiles}</div>
        </div>
        <div>
          <div class="mono tile-sec-label" style="color:#C9421E;">still human (${unsolved.length})</div>
          <div class="grid-7">${unsolvedTiles}</div>
        </div>
      </div>
    </div>
  </div>

  <div class="mono footer">
    <span>speedysebas.github.io/superhuman-frontier</span>
    <span class="cta">prove us wrong -&gt;</span>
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
    padding: 7px 0;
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
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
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
        superhuman frontier · snapshot dec 17, 2026 · 44 categories
      </div>
      <div class="serif h1">
        <span style="color:#176846;">${fallen.length} fallen.</span>
        <span style="color:#C9421E;margin-left:14px;">${unsolved.length} still human.</span>
      </div>
    </div>
    <div class="mono note-box">
      world-#1 bar · head-to-head, math, or &gt;95% ladder stats · fair rules
    </div>
  </div>

  <div class="cols">
    <!-- Left Column: Fallen + 2026 wave -->
    <div class="sheet">
      <div>
        <div class="sec-hdr">
          <span class="serif" style="font-size:22px;font-weight:700;color:#176846;">the 2026 fallen wave (${wave2026.length})</span>
          <span class="mono" style="font-size:12px;color:#555047;">+${priorCount} earlier (1994-2025)</span>
        </div>

        <div style="margin-top:4px;">
          ${wave2026
            .slice(0, 8)
            .map(
              (c) => `
            <div class="row-item">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
                <span style="font-size:13.5px;font-weight:700;color:#1A1917;">#${String(c.canonical_number).padStart(2, '0')} ${escapeHtml(c.name)}</span>
                <span class="mono" style="font-size:11px;color:#176846;white-space:nowrap;">${escapeHtml(c.proof_tier.replace('_', ' '))}</span>
              </div>
              <div style="font-size:11.5px;color:#555047;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(c.flagship_agent)}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div style="background:#EDE8DC;border:1px solid #D8D1C2;padding:10px 12px;margin-top:8px;">
        <div class="mono" style="font-size:11px;font-weight:700;color:#176846;">1994-2025 ALSO FALLEN (${priorCount})</div>
        <div style="font-size:12px;color:#1A1917;margin-top:3px;line-height:1.35;">
          Chess, Go, Checkers, Shogi · Backgammon · Poker · Bridge declarer play · 17-hero Dota 2 · GT Sophy &amp; Swift drones · Atari 57 · Jeopardy! &amp; trivia · Scrabble &amp; grid solvers · ESC-50 sound sorting
        </div>
      </div>
    </div>

    <!-- Right Column: Still Human + 44-tile map + High-threat near misses -->
    <div class="sheet">
      <div>
        <div class="sec-hdr">
          <span class="serif" style="font-size:22px;font-weight:700;color:#C9421E;">still human (${unsolved.length}) &amp; close calls</span>
          <span class="mono" style="font-size:12px;color:#555047;">44-tile map below</span>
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
          <div>
            <div class="mono" style="font-size:12px;font-weight:700;color:#C9421E;">GAMES (19)</div>
            <div style="font-size:12.5px;color:#555047;margin-top:4px;line-height:1.4;">
              Factorio Space Age, NetHack/DCSS streaks, War in the East 2, MIT Mystery Hunt, Full-Press Diplomacy, Trackmania COTD, EVE Online
            </div>
          </div>
          <div>
            <div class="mono" style="font-size:12px;font-weight:700;color:#C9421E;">SOUND &amp; FAKES (2)</div>
            <div style="font-size:12.5px;color:#555047;margin-top:4px;line-height:1.4;">
              Compressed deepfake video (CharadesDF 53.7% vs 78.4%), weird sound riddles &amp; old photos (YearGuessr)
            </div>
          </div>
          <div>
            <div class="mono" style="font-size:12px;font-weight:700;color:#C9421E;">CREATIVE &amp; DEBATE (5)</div>
            <div style="font-size:12.5px;color:#555047;margin-top:4px;line-height:1.4;">
              Word-capped debate, full-length novels, top-tier comedy, original songwriting, inventing new art styles
            </div>
          </div>
        </div>
        <div style="background:#EDE8DC;border:1px solid #D8D1C2;padding:9px 12px;margin-top:16px;font-size:12px;color:#555047;line-height:1.4;">
          <strong style="color:#1A1917;">carve-outs keep it honest:</strong>
          Ataraxos (Stratego) doesn't cross off 3D detective games. Darmok (Times Cryptics) doesn't cross off MIT Mystery Hunt. The Rogue AI (150-card Cyberpunk) doesn't cross off Magic: The Gathering.
        </div>
      </div>

      <div style="border-top:1px solid #D8D1C2;padding-top:12px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:14px;">
        <div>
          <div class="mono" style="font-size:11px;color:#176846;font-weight:700;margin-bottom:5px;">FALLEN (18)</div>
          <div style="display:grid;grid-template-columns:repeat(9,28px);gap:4px;">${fallenTiles}</div>
        </div>
        <div>
          <div class="mono" style="font-size:11px;color:#C9421E;font-weight:700;margin-bottom:5px;">STILL HUMAN (26)</div>
          <div style="display:grid;grid-template-columns:repeat(13,28px);gap:4px;">${unsolvedTiles}</div>
        </div>
      </div>
    </div>
  </div>

  <div class="mono footer">
    <span>scoreboard: https://speedysebas.github.io/superhuman-frontier/</span>
    <span>repo &amp; prs: https://github.com/SpeedySebas/superhuman-frontier</span>
    <span style="color:#C9421E;font-weight:700;">prove us wrong -&gt;</span>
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
