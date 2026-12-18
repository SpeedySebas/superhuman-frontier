# Hacker News (`Show HN`) Draft

**Target Venue:** Hacker News (`https://news.ycombinator.com/submit`)
**URL to Submit:** `https://speedysebas.github.io/superhuman-frontier/`
**Repo:** `https://github.com/SpeedySebas/superhuman-frontier`

---

## Title Options (Pick One — Max 80 Chars)

1. `Show HN: Superhuman AI Frontier – 18 fallen vs. 26 unsolved domains (Dec 2026)` *(79 chars — Recommended)*
2. `Show HN: An adversarial scoreboard of what AI still can't beat world #1 humans at` *(80 chars)*
3. `Show HN: Mapping the 44-category superhuman AI boundary as data-as-code` *(71 chars)*

---

## First Comment (Paste Immediately After Submitting)

Hi HN,

I built an adversarial, data-as-code scoreboard mapping the boundary of **world-#1 superhuman AI** as of December 17, 2026: **18 Fallen · 26 Still Human**.

Live site: https://speedysebas.github.io/superhuman-frontier/
Repo & YAML dataset: https://github.com/SpeedySebas/superhuman-frontier

### Why another capability tracker?
Most AI benchmarks either track average-human baselines or get dragged into goalpost-moving whenever a system sweeps a narrow variant. We tried to enforce three crisp rules in `data/categories.yaml` + `METHODOLOGY.md`:

1. **The bar is the best human on Earth (not average humans or 99.9%).**
2. **Any autonomous system counts** (RL, LLMs, search, MILP/SAT, hybrids) under fair rules (no memory-hooking/packet-sniffing, no superhuman APM loopholes).
3. **Three explicit proof tiers mark a domain Fallen:**
   - *Tier 1 — Direct Head-to-Head Championship* (e.g., AlphaGo, Ataraxos beating Stratego #1 Pim Niemeijer 15–4–1, Darmok winning the 2026 *Times* Cryptic final faster than Mark Goodliffe).
   - *Tier 2 — Mathematical / Game-Theoretic Proof* (e.g., Chinook Checkers, Cepheus HU Limit Poker).
   - *Tier 3 — High-Probability Statistical Extrapolation (>95%)* where no formal championship match was staged, e.g. *Average Joe* finishing #1 on Generals.io (81.5% across 1,000 public ladder games) or *The Rogue AI* going 307–31 against the top two players on Cyberpunk TCG's 150-card launch set.

### Anti-loophole carve-outs
Every **Unsolved** entry lists explicit **In-Scope Flagships**, **Closest Challengers**, and **Explicit Carve-Outs** pointing straight to the adjacent **Fallen** entry so readers can see why a famous win didn't cross off the broader frontier:
- *Ataraxos* conquering Stratego (`fallen-03`) did **not** cross off open-ended 3D detective investigation (`unsolved-08`, where VLMs still score 9.1% vs. 100% human on hard PuzzleMixEscape rooms).
- *The Rogue AI* conquering Cyberpunk TCG's 150-card launch set (`fallen-06`) did **not** cross off 1,000+ card multi-expansion TCGs like Magic: The Gathering (`unsolved-12`, marked High Threat).
- *Darmok* beating the *Times* Cryptic Championship (`fallen-12`) did **not** cross off uninstructed puzzlehunts like MIT Mystery Hunt or PuzzleWorld (`unsolved-05`).
- *OpusSolver* sweeping Opus Magnum sprints (`fallen-14`) did **not** cross off Factorio Space Age (`unsolved-01`: ~242h for a 9-agent harness vs. 6h 39m human record).

### Technical setup
- Single source of truth: `data/categories.yaml` validated against `data/schema.json` by `scripts/validate.mjs` on every PR.
- Static Astro + Tailwind build with filterable tabs (`Unsolved`, `Fallen`, `Timeline 1994–2026`), pre-filled GitHub Issue challenge links on every card, and an RSS feed at `/rss.xml` generated from `CHANGELOG.md`.

What on this list is already broken that we missed, or which carve-out do you disagree with? PRs and adversarial counterexamples are very welcome.
