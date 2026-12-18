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

const fallenPct = ((fallen.length / dataset.summary.total) * 100).toFixed(1);
const unsolvedPct = ((unsolved.length / dataset.summary.total) * 100).toFixed(1);

const groups = ['Core Games', 'Perceptual & Forensic', 'Subjective & Creative'].map((g) => ({
  name: g,
  fallen: fallen.filter((c) => c.group === g).length,
  unsolved: unsolved.filter((c) => c.group === g).length
}));

const wave2026 = fallen.filter((c) => c.year_fallen === '2026' || c.canonical_number === 12);
const priorCount = fallen.length - wave2026.length;

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildOgHtml() {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #0B0E13;
    color: #F3F5F8;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
    padding: 56px 64px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
  }
  .grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }
  .content { position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: space-between; height: 100%; }
  .eyebrow {
    font-family: Consolas, "Courier New", monospace;
    font-size: 16px;
    letter-spacing: 0.14em;
    color: #9CA5B4;
    text-transform: uppercase;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .pill {
    border: 1px solid #2C3647;
    background: #141922;
    padding: 6px 14px;
    border-radius: 6px;
    color: #E2E8F0;
    font-size: 14px;
  }
  .headline {
    margin-top: 22px;
    font-size: 62px;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.08;
  }
  .fallen-num { color: #2DD4BF; }
  .unsolved-num { color: #60A5FA; }
  .subtitle {
    margin-top: 18px;
    font-size: 24px;
    line-height: 1.4;
    color: #A1AAB8;
    max-width: 960px;
  }
  .bar-wrap { margin-top: 28px; }
  .bar-labels {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    font-family: Consolas, monospace;
    font-size: 14.5px;
    margin-bottom: 10px;
  }
  .bar {
    height: 22px;
    width: 100%;
    border-radius: 999px;
    overflow: hidden;
    display: flex;
    border: 1px solid #2C3647;
    background: #141922;
  }
  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin-top: 22px;
  }
  .card {
    background: #131820;
    border: 1px solid #263040;
    border-radius: 12px;
    padding: 18px 20px;
  }
  .card-title { font-size: 15px; color: #9CA5B4; font-weight: 600; }
  .card-nums {
    margin-top: 8px;
    font-family: Consolas, monospace;
    font-size: 20px;
    font-weight: 700;
    white-space: nowrap;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #252E3D;
    padding-top: 18px;
    font-family: Consolas, monospace;
    font-size: 16px;
    color: #9CA5B4;
  }
  .cta {
    color: #FFFFFF;
    background: #1D4ED8;
    padding: 8px 16px;
    border-radius: 8px;
    font-weight: 600;
  }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="content">
    <div>
      <div class="eyebrow">
        <span>SUPERHUMAN AI FRONTIER TRACKER · CANONICAL v${escapeHtml(dataset.version)}</span>
        <span class="pill">AS OF DEC 17, 2026</span>
      </div>
      <div class="headline">
        <span class="fallen-num">${fallen.length} Fallen</span>
        <span style="color:#4B5563"> · </span>
        <span class="unsolved-num">${unsolved.length} Still Human</span>
      </div>
      <div class="subtitle">
        Mapping the exact boundary where autonomous machines beat the best human on Earth—verified across Direct H2H, Mathematical Proof, and &gt;95% Statistical Extrapolation.
      </div>
      <div class="bar-wrap">
        <div class="bar-labels">
          <span style="color:#2DD4BF">${fallen.length} Checked-Off (${fallenPct}%)</span>
          <span style="color:#F87171">High Threat Near-Misses: #12 Expanding TCGs · #14 Full-Roster MOBAs</span>
          <span style="color:#60A5FA">${unsolved.length} Unsolved (${unsolvedPct}%)</span>
        </div>
        <div class="bar">
          <div style="width:${fallenPct}%; background:#14B8A6;"></div>
          <div style="width:${unsolvedPct}%; background:#2563EB;"></div>
        </div>
      </div>
      <div class="cards">
        ${groups
          .map(
            (g) => `
          <div class="card">
            <div class="card-title">${escapeHtml(g.name)}</div>
            <div class="card-nums">
              <span style="color:#2DD4BF">${g.fallen} Fallen</span>
              <span style="color:#4B5563"> / </span>
              <span style="color:#60A5FA">${g.unsolved} Unsolved</span>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
    <div class="footer">
      <span>github.com/SpeedySebas/superhuman-frontier</span>
      <span class="cta">Prove Us Wrong → Submit a PR</span>
    </div>
  </div>
</body>
</html>`;
}

function buildScoreboardHtml() {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1600px;
    height: 900px;
    background: #0B0E13;
    color: #F3F5F8;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
    padding: 36px 48px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
  }
  .grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 36px 36px;
    pointer-events: none;
  }
  .wrap { position: relative; z-index: 1; display: flex; flex-direction: column; height: 100%; justify-content: space-between; }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-bottom: 1px solid #252E3D;
    padding-bottom: 16px;
  }
  .mono { font-family: Consolas, "Courier New", monospace; }
  .eyebrow {
    font-size: 13.5px;
    letter-spacing: 0.14em;
    color: #9CA5B4;
    text-transform: uppercase;
  }
  .h1 {
    margin-top: 6px;
    font-size: 48px;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.05;
  }
  .badge {
    border: 1px solid #2E384A;
    background: #141922;
    padding: 8px 14px;
    border-radius: 8px;
    font-size: 14px;
    color: #CBD5E1;
  }
  .bar-row { margin-top: 14px; }
  .bar-meta {
    display: flex;
    justify-content: space-between;
    font-size: 15px;
    margin-bottom: 7px;
  }
  .bar {
    height: 16px;
    border-radius: 999px;
    overflow: hidden;
    display: flex;
    border: 1px solid #2A3444;
    background: #141922;
  }
  .columns {
    display: grid;
    grid-template-columns: 1fr 1.12fr;
    gap: 22px;
    margin-top: 18px;
    flex: 1;
    min-height: 0;
  }
  .panel {
    background: #121720;
    border: 1px solid #252E3D;
    border-radius: 14px;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .panel-hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 10px;
    border-bottom: 1px solid #222B3A;
  }
  .panel-title { font-size: 18px; font-weight: 700; }
  .list { margin-top: 10px; display: flex; flex-direction: column; gap: 8px; }
  .item {
    background: #181F2B;
    border: 1px solid #283244;
    border-radius: 8px;
    padding: 9px 12px;
    font-size: 13.5px;
    line-height: 1.3;
  }
  .item-threat {
    background: rgba(239, 68, 68, 0.10);
    border: 1px solid rgba(248, 113, 113, 0.42);
    border-radius: 8px;
    padding: 11px 14px;
    font-size: 14px;
    line-height: 1.35;
  }
  .tag-fallen { color: #2DD4BF; font-weight: 700; }
  .tag-threat { color: #F87171; font-weight: 700; }
  .tag-unsolved { color: #60A5FA; font-weight: 700; }
  .sub-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-top: 12px;
  }
  .mini {
    background: #171E29;
    border: 1px solid #263143;
    border-radius: 8px;
    padding: 11px 12px;
  }
  .footer {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid #252E3D;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14.5px;
    color: #9CA5B4;
  }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="wrap">
    <div>
      <div class="top">
        <div>
          <div class="mono eyebrow">SUPERHUMAN AI FRONTIER SCOREBOARD · DEC 17, 2026 · 44 CANONICAL CATEGORIES</div>
          <div class="h1">
            <span style="color:#2DD4BF">${fallen.length} Fallen</span>
            <span style="color:#4B5563"> · </span>
            <span style="color:#60A5FA">${unsolved.length} Still Human</span>
          </div>
        </div>
        <div class="mono badge">World-#1 Bar · 3 Proof Tiers · Anti-Loophole Carve-Outs</div>
      </div>

      <div class="bar-row">
        <div class="mono bar-meta">
          <span style="color:#2DD4BF">${fallen.length} Checked Off (${fallenPct}%)</span>
          <span style="color:#9CA5B4">Core Games: 14 / 19 &nbsp;|&nbsp; Perceptual &amp; Forensic: 3 / 2 &nbsp;|&nbsp; Subjective &amp; Creative: 1 / 5</span>
          <span style="color:#60A5FA">${unsolved.length} Unsolved (${unsolvedPct}%)</span>
        </div>
        <div class="bar">
          <div style="width:${fallenPct}%; background:#14B8A6;"></div>
          <div style="width:${unsolvedPct}%; background:#2563EB;"></div>
        </div>
      </div>
    </div>

    <div class="columns">
      <div class="panel">
        <div>
          <div class="panel-hdr">
            <span class="panel-title" style="color:#2DD4BF">✓ The 2026 Fallen Wave (${wave2026.length} Flagships)</span>
            <span class="mono" style="font-size:12px; color:#9CA5B4;">+${priorCount} Prior / Multi-Year (1994–2026)</span>
          </div>
          <div class="list">
            ${wave2026
              .map(
                (c) => `
              <div class="item">
                <div class="mono" style="font-size:11.5px;">
                  <span class="tag-fallen">FALLEN #${String(c.canonical_number).padStart(2, '0')} · ${escapeHtml(c.year_fallen)}</span>
                  <span style="color:#64748B;"> · </span>
                  <span style="color:#CBD5E1;">${escapeHtml(c.proof_tier.toUpperCase())}</span>
                </div>
                <div style="font-weight:600; margin-top:2px; color:#F1F5F9;">${escapeHtml(c.name)}</div>
                <div style="font-size:12px; color:#9CA5B4; margin-top:2px;">${escapeHtml(c.flagship_agent)}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>
        <div class="item" style="margin-top:10px; border-color:#264543; background:#111F21;">
          <div class="mono" style="font-size:11.5px; color:#2DD4BF; font-weight:700;">+13 ADDITIONAL FALLEN CATEGORIES (1994–2026)</div>
          <div style="font-size:12px; color:#CBD5E1; margin-top:3px; line-height:1.35;">
            Chess/Go/Checkers · Backgammon · Poker · Bridge Declarer · 17-Hero Dota 2 · GT Sophy &amp; Swift Drones · Atari 57 · Jeopardy!/Trivia · Scrabble/Grid · OpusSolver/OpenTTD · GeoGuessr PIGEON · Clean Stills · ESC-50
          </div>
        </div>
      </div>

      <div class="panel">
        <div>
          <div class="panel-hdr">
            <span class="panel-title" style="color:#60A5FA">Still Human: High-Threat &amp; Key Unsolved Frontiers</span>
            <span class="mono" style="font-size:12px; color:#9CA5B4;">26 Open Categories</span>
          </div>

          <div class="list">
            ${highThreats
              .map(
                (c) => `
              <div class="item-threat">
                <div class="mono" style="font-size:12px;">
                  <span class="tag-threat">HIGH THREAT · UNSOLVED #${String(c.canonical_number).padStart(2, '0')}</span>
                </div>
                <div style="font-weight:700; margin-top:3px; color:#FFFFFF;">${escapeHtml(c.name)}</div>
                <div style="font-size:12.5px; color:#E2E8F0; margin-top:3px;">
                  <strong>Closest:</strong> ${escapeHtml(c.closest_challenger.name)} — ${escapeHtml(c.closest_challenger.why_falls_short)}
                </div>
              </div>`
              )
              .join('')}
          </div>

          <div class="sub-grid">
            <div class="mini">
              <div class="mono tag-unsolved" style="font-size:12px;">CORE GAMES (19)</div>
              <div style="font-size:12.5px; color:#CBD5E1; margin-top:4px; line-height:1.35;">
                Factorio Space Age · DCSS Survival · War in the East 2 · Mystery Hunt · Full-Press Diplomacy · Blood on the Clocktower · Trackmania COTD
              </div>
            </div>
            <div class="mini">
              <div class="mono tag-unsolved" style="font-size:12px;">PERCEPTUAL (2)</div>
              <div style="font-size:12.5px; color:#CBD5E1; margin-top:4px; line-height:1.35;">
                OOD &amp; Degraded Deepfakes (CharadesDF) · Acoustic Reasoning &amp; Archival Forensics (YearGuessr, Odd Echo)
              </div>
            </div>
            <div class="mini">
              <div class="mono tag-unsolved" style="font-size:12px;">CREATIVE (5)</div>
              <div style="font-size:12.5px; color:#CBD5E1; margin-top:4px; line-height:1.35;">
                Word-Capped Formal Debate · Complete Original Novels · Elite Comedy · Original Songwriting · Original Fine Art
              </div>
            </div>
          </div>
        </div>

        <div class="item" style="margin-top:12px; border-color:#26364F; background:#141C2A;">
          <span class="mono" style="color:#60A5FA; font-weight:700;">ANTI-LOOPHOLE RULE:</span>
          <span style="color:#CBD5E1; font-size:13px;"> Every Unsolved entry explicitly links out-of-scope breakthroughs (e.g. Ataraxos ≠ 3D Detective; Darmok ≠ Mystery Hunt; The Rogue AI ≠ Magic: The Gathering).</span>
        </div>
      </div>
    </div>

    <div class="mono footer">
      <span>Live Scoreboard: https://speedysebas.github.io/superhuman-frontier/</span>
      <span>Repo &amp; PRs: https://github.com/SpeedySebas/superhuman-frontier</span>
      <span style="color:#FFFFFF; font-weight:700;">PROVE US WRONG →</span>
    </div>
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
