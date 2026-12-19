# Hacker News (`Show HN`) Draft

Target: Hacker News (`https://news.ycombinator.com/submit`)
URL to submit: `https://speedysebas.github.io/superhuman-frontier/`
Repo: `https://github.com/SpeedySebas/superhuman-frontier`

---

## Title Options (Max 80 Chars)

1. `Show HN: Superhuman AI Frontier - 19 Fallen vs. 27 Still-Human Categories` *(74 chars, recommended)*
2. `Show HN: Tracking the 46 domains where AI beats (or loses to) #1 humans` *(73 chars)*
3. `Show HN: A PR-driven map of where autonomous AI beats the best human on earth` *(79 chars)*

---

## First Comment (Paste Immediately After Submitting)

Hey HN, I put together a static site and YAML dataset tracking where autonomous AI actually ties or beats the single best human on earth, and where top humans still win (as of Dec 19, 2026: 19 fallen, 27 still human).

Site: https://speedysebas.github.io/superhuman-frontier/
Repo & YAML: https://github.com/SpeedySebas/superhuman-frontier

Most AI capability lists break down in one of two ways. Either people declare a whole game or skill "done" because a model beat average crowdworkers on a narrow test, or they refuse to count anything unless someone rented a stage for a televised championship match.

So I tried keeping the rules simple in `data/categories.yaml` and `METHODOLOGY.md`.

First, the bar is the single best human on Earth, not average players or 99.9%. Any autonomous system counts (RL, LLMs, tree search, MILP/SAT solvers, or hybrids) with one hard rule: no breaking the game's information rules (no reading hidden opponent cards, fog-of-war enemy positions, or unseen state out of RAM or network packets). No artificial APM or reaction-time cap applies; if a bot plays inside the game's actual physics and legal information and still beats the best humans, even at 1ms reaction time, it counts.

Second, a category only gets marked fallen if it clears one of three proof tiers:

1. Direct head-to-head match against the reigning world #1 or championship field (AlphaGo, Ataraxos beating Stratego #1 Pim Niemeijer 15-4-1, Darmok beating 14-time champ Mark Goodliffe in the 2026 Times Cryptic final with zero errors).
2. Formal math or game-theoretic solve with bounded exploitability below human errors (Chinook Checkers, Cepheus Heads-Up Limit Poker).
3. Overwhelming statistical evidence (>95% odds of matching world #1) when nobody staged a title match, like Average Joe hitting #1 on the Generals.io public ladder (81.5% across 1,000 games), The Rogue AI going 307-31 against the top two players on Cyberpunk TCG's 150-card launch set, or hobbyist self-play RL + search bots topping all three major Pokémon Showdown ladders between Aug and Nov 2026 (Jaxcalibur / xTimeCrystalBot, Nessie123 / mikumiku37, Pokerus).

Third, every still-human category lists exact carve-outs linking straight to adjacent fallen wins so narrow breakthroughs don't get inflated:

- Ataraxos beating Stratego (`fallen-03`) doesn't cross off 3D detective investigation (`unsolved-08`, where vision models sit at 9.1% vs. 100% human on hard PuzzleMixEscape rooms).
- The Rogue AI beating Cyberpunk TCG's 150-card launch set (`fallen-06`) and Pokémon Showdown bots topping Randbats, VGC Reg M-C, and Gen 9 OU (`fallen-19`) don't cross off 1,000+ card expanding natural-language TCGs like Magic: The Gathering (`unsolved-12`, marked as a close call).
- Anthropic's Claude Conjectures (Dec 17, 2026) scanned genomics databases for ~2.3M raw leads curated down to 270 conjectures by human biologists (`unsolved-27`, new `Scientific Discovery` group — high throughput isn't autonomous scientific taste yet).
- Darmok winning the Times Cryptic Championship (`fallen-12`) doesn't cross off uninstructed puzzlehunts like MIT Mystery Hunt or PuzzleWorld (`unsolved-05`).
- OpusSolver sweeping Opus Magnum sprints (`fallen-14`) doesn't cross off Factorio Space Age (`unsolved-01`: ~242h for a 9-agent harness vs. the 6h 39m human speedrun record).

Under the hood, `data/categories.yaml` is validated against `data/schema.json` by `scripts/validate.mjs` on every PR, built into a static Astro site with an interactive 46-tile map, pre-filled GitHub issue challenge links on every row, and an RSS feed at `/rss.xml` driven by `CHANGELOG.md`.

What on this list is already outdated that I missed, or where did I draw a carve-out line in the wrong place? PRs and counterexamples are very welcome.
