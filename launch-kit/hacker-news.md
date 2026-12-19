# Hacker News (`Show HN`) Draft

Target: Hacker News (`https://news.ycombinator.com/submit`)
URL to submit: `https://speedysebas.github.io/superhuman-frontier/`
Repo: `https://github.com/SpeedySebas/superhuman-frontier`

---

## Title Options (Max 80 Chars)

1. `Show HN: Superhuman AI Frontier - 19 Fallen vs. 27 Still-Human Categories` *(74 chars, recommended)*
2. `Show HN: Tracking the 46 domains where AI beats (or loses to) #1 humans` *(73 chars)*
3. `Show HN: A PR-driven map of where autonomous AI beats the best human on Earth` *(77 chars)*

---

## First Comment (Paste Immediately After Submitting)

Hey HN, I put together a static site and YAML dataset tracking where autonomous AI reliably beats (strictly exceeds) the single best human on Earth, and where top humans still win (v1.1 as of Dec 19, 2026: 19 fallen, 27 still human).

Site: https://speedysebas.github.io/superhuman-frontier/
Repo & YAML: https://github.com/SpeedySebas/superhuman-frontier

Most AI capability lists break down in one of two ways. Either people declare a whole game or skill "done" because a model beat average crowdworkers on a narrow test, or they refuse to count anything unless someone rented a stage for a televised championship match.

So I kept the rules explicit in `data/categories.yaml` and `METHODOLOGY.md`.

First, the bar is strictly beating the single best human on Earth (not average players or 99.9%—and for closed perceptual benchmarks with no world-#1 leaderboard like static AI-image detection or ESC-50, near-ceiling error rates above the human perceptual ceiling). Any autonomous system counts (RL, LLMs, tree search, MILP/SAT solvers, classifiers, or hybrids) under two core fair-play rules: full runtime autonomy (no human-in-the-loop play) and no hidden-information cheats (no reading unseen opponent cards, fog-of-war enemy positions, or unseen state out of RAM or network packets). Legal visible-state APIs are allowed in symbolic games (TCGs, board games, routing tycoons); raw visual/audio input is required where scene reading is the core skill (3D detective games, Fortnite Build Mode, VR). No artificial APM or reaction-time cap applies.

Second, a category only gets marked fallen if it clears one of three proof tiers:

1. Direct head-to-head match against the reigning world #1 or championship field under the Bayesian weight-of-evidence standard (AlphaGo; Ataraxos beating Stratego #1 Pim Niemeijer 15-4-1; Darmok solving the 30-clue 2026 *Times* Cryptic final in 6m 52s error-free—3m 13s faster than champion Liam Hughes—while solving a clue that tripped up 14-time champ Mark Goodliffe; NooK winning 67 of 80 duplicate-board sets across 800 deals vs. 8 Bridge world champs; OpenAI Five sweeping OG 2-0 corroborated by a 7,215-42 / 99.4% public Arena record).
2. Formal math or game-theoretic solve with bounded exploitability below human errors (Chinook Checkers, Cepheus Heads-Up Limit Poker, formally solved sub-games like Wordle/Sudoku/Nonograms).
3. Overwhelming statistical evidence (>95% odds of strictly exceeding world #1) when nobody staged a title match—like Average Joe hitting #1 on Generals.io (81.5% across 1,000 games), The Rogue AI going 92-5 (94.8%) on ladder and 307-31 (90.8%) against the top two players on Cyberpunk TCG's static 150-card launch set, Pokémon Showdown bots topping Randbats/VGC/OU (Fallen #19), Go-Explore and LBC breaking Atari human world records, BEATs (98.1%) on ESC-50, and AIFo (97.05%) on unedited AI stills.

Third, every still-human category lists exact carve-outs linking straight to adjacent fallen wins so narrow breakthroughs don't get inflated:

- Ataraxos beating Stratego (`fallen-03`) doesn't cross off 3D detective investigation (`unsolved-08`, where vision models sit at 9.1% vs. 100% human across 94 PuzzleMixEscape levels).
- The Rogue AI beating Cyberpunk TCG's static 150-card launch set (`fallen-06`) and Pokémon Showdown bots (`fallen-19`) don't cross off large-pool, multi-expansion text-driven TCGs like Magic: The Gathering (`unsolved-12`, marked as a close call).
- Darmok winning the *Times* Cryptic Championship (`fallen-12`) doesn't cross off uninstructed puzzlehunts like MIT Mystery Hunt or PuzzleWorld (`unsolved-05`).
- OpusSolver sweeping Opus Magnum sprints (`fallen-14`, 2024) doesn't cross off Factorio Space Age (`unsolved-01`: ~242h for a 9-agent harness vs. the 6h 39m 53s Any% human speedrun record).
- Claude Conjectures (`unsolved-27`, new `Scientific Discovery` group) generated ~2.3M raw genomics leads (60k reviewed) that human biologists filtered down to 270 conjectures—not autonomous high-precision hypothesis selection yet.

Under the hood, `data/categories.yaml` is validated against `data/schema.json` by `scripts/validate.mjs` on every PR, built into a static Astro site with an interactive 46-tile map, pre-filled GitHub issue challenge links on every row, and an RSS feed at `/rss.xml` driven by `CHANGELOG.md`.

What on this list is already outdated that I missed, or where did I draw a carve-out line in the wrong place? PRs and counterexamples are very welcome.
