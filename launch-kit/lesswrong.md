# LessWrong Launch Draft

**Target Venue:** LessWrong (AI / Capabilities / Forecasting / Benchmarking)
**Attach / Embed:** `launch-kit/scoreboard-graphic.png`
**Live Site:** https://speedysebas.github.io/superhuman-frontier/
**Repository:** https://github.com/SpeedySebas/superhuman-frontier
**Methodology:** https://speedysebas.github.io/superhuman-frontier/methodology/
**Audit Log:** https://speedysebas.github.io/superhuman-frontier/audit-log/

---

## Suggested Post Title Options
1. **18 Fallen, 26 Still Human: An Adversarial Map of the Superhuman AI Boundary (Dec 2026)**
2. **Prove Us Wrong: A Data-as-Code Scoreboard Tracking Every Remaining Unsolved Domain for Superhuman AI**

---

## Post Body (Ready to Paste)

Most "AI vs. human" capability trackers break down for one of two opposite reasons:
1. **Hype inflation:** Declaring an entire domain "solved" because a model beats average crowdworkers, solves a narrow sub-variant, or exploits a speed or memory-hooking loophole.
2. **Goalpost moving:** Refusing to check off a genuinely fallen domain because nobody happened to stage a televised championship match.

To fix both failure modes at once, we built the **Superhuman AI Frontier** scoreboard ([live site](https://speedysebas.github.io/superhuman-frontier/) · [GitHub repo](https://github.com/SpeedySebas/superhuman-frontier)) as a canonical, PR-driven `data/categories.yaml` dataset mapping **44 distinct competitive, perceptual, forensic, and creative domains** as of **December 17, 2026**:

- **18 Checked-Off / Fallen Categories** (where machines already equal or beat the best human on Earth)
- **26 Unsolved Frontiers** (where humanity's world-#1 ceiling still holds)

---

### 1. The Epistemic Standard: World #1 + Three Valid Proof Tiers

Our target bar is **not** "median human", "99.9th percentile", or a lucky best-of-one upset. An autonomous machine (LLM, RL, search, SAT/MILP, or hybrid) must reliably equal or beat the **best human on Earth** under fair rules—no memory-hooking or packet-sniffing in partial-observability games, and no superhuman APM loopholes where speed wasn't the intended skill.

Crucially, **any** of three proof tiers suffices to mark a category **Fallen**:

1. **Tier 1 — Direct Head-to-Head Championship Proof:** Defeated the reigning world #1 or championship field in a regulated, fair match (e.g., *AlphaGo* vs. Lee Sedol/Ke Jie; *Ataraxos* vs. 4-time Stratego world champion Pim Niemeijer; *Darmok* vs. 14-time *Times* Cryptic champion Mark Goodliffe; *NooK* vs. eight Bridge world champions in fixed-bidding declarer play).
2. **Tier 2 — Mathematical / Game-Theoretic Proof:** Formally weakly/strongly solved or proven near-Nash optimal with exploitability bounded below human error rates (e.g., *Chinook* in Checkers; *Cepheus* in Heads-Up Limit Hold'em).
3. **Tier 3 — High-Probability Statistical Extrapolation (>95%):** No formal world championship title match was staged, yet overwhelming quantitative evidence—such as massive Elo/ladder dominance over top humans or large-sample controlled benchmarks—proves with >95% probability that the system matches or exceeds world #1 (e.g., *Average Joe* on the Generals.io public ladder; *The Rogue AI* on Cyberpunk TCG's launch set; *Quackle/Maven* in Scrabble; *eXtreme Gammon* PR error in Backgammon; *ESC-50* audio classifiers; *MIRAGE-R1 / AIFo* on clean static AI stills).

---

### 2. Why We Split Instead of Hand-Waving: Two Adversarial Audit Rounds

Before releasing v1.0, we put the list through two adversarial audit rounds against the **2026 wave** of breakthroughs. Every time a new system beat a narrow slice of a frontier, we forced a choice: either check off the whole frontier, or split out the exact solved slice and encode an **Explicit Carve-Out** on the harder frontier left standing:

- **Ataraxos (Stratego, Sept/Oct 2026, [arXiv:2511.07312](https://arxiv.org/abs/2511.07312)):** Defeated Pim Niemeijer 15–4–1 across 20 games. This crossed off **Fallen #3 (Closed-Grid Imperfect-Information 2-Player Board Games)** under Tier 1, while explicitly carving out **Unsolved #8 (Open-Ended 3D Detective Investigation Under Partial Observability)**—where frontier VLMs still hit 9.1% vs. 100% human on hard PuzzleMixEscape rooms ([arXiv:2612.00725](https://arxiv.org/abs/2612.00725)).
- **Average Joe (Generals.io, ICML 2026 Workshop, [arXiv:2606.23348](https://arxiv.org/abs/2606.23348)):** Trained via JAX self-play PPO; won 81.5% across 1,000 public 1v1 ladder games to finish world #1 (27–12 vs. #1 human, 172–58 vs. #2 human) under human observation and action-rate constraints. This crossed off **Fallen #7 (2D Fixed-Mechanic Procedural RTS)** via Tier 3 statistical extrapolation—leaving **Unsolved #13 (Few-Shot Real-Time Adaptation to Human-Designed OOD Levels)** open for blind Trackmania COTD and Mario Maker 2 levels.
- **The Rogue AI (Cyberpunk TCG 150-Card Launch Set, Dec 2026, [ChoomBattler](https://choombattler.com)):** Self-play RL playing via the public API with zero hidden-hand leaks; reached #1 on ChoomBattler (>97% boss record) and went 307–31 (90.8%) against the top two Bo3/Bo1 players. This crossed off **Fallen #6 (Small-Pool, Fixed-Set Commercial TCGs <200 Cards)** via Tier 3, and immediately flagged **Unsolved #12 (Large-Pool, Continuously Expanding, Text-Driven Combinatorial Card Games, 1,000+ Cards)** as **High Threat**.
- **Darmok (UT Austin, Nov 2026, [arXiv:2611.13557](https://arxiv.org/abs/2611.13557)):** Solved the 2026 *Times* Cryptic Crossword Championship final nearly three minutes faster than 14-time champion Mark Goodliffe with zero errors. This crossed off **Fallen #12 (Standard & Rule-Bound Cryptic Crosswords)**, while leaving **Unsolved #5 (Uninstructed Lateral Puzzlehunts & Multimodal Wordplay)** open (where AI still hits ~39.3% on EnigmaEval [[arXiv:2502.08859](https://arxiv.org/abs/2502.08859)] and 18% vs. 44.4% humans on ICLR 2026 PuzzleWorld [[arXiv:2506.06211](https://arxiv.org/abs/2506.06211)]).
- **Unconstrained Interactive Text Persuasion (June 2026, [arXiv:2606.16475](https://arxiv.org/abs/2606.16475)):** Out-persuaded coached elite debaters by +4.1 pp and professional canvassers by +10.8 pp in live chat, crossing off **Fallen #18**—yet fell back to parity once message length and throughput were equalized, preserving **Unsolved #22 (Static, Word-Capped Formal Debate & Rhetoric)**.

---

### 3. Complete Canonical Map (18 Fallen · 26 Still Human)

#### Checked-Off / Fallen (18)
1. **Perfect-Information Classical Board Games** (1994–2017) — Chinook, Deep Blue/Stockfish, Logistello/Edax, AlphaGo, Elmo/AlphaZero (`Tier 1 + Tier 2`)
2. **Stochastic Perfect-Information Board Games** (1995–2010) — TD-Gammon, GNU Backgammon, eXtreme Gammon (`Tier 3 + Tier 1`)
3. **Closed-Grid Imperfect-Information 2-Player Board Games** (2026) — Ataraxos (`Tier 1`)
4. **No-Limit Poker & Fixed-Rules Imperfect-Information Betting** (2015–2019) — Cepheus, Libratus/DeepStack, Pluribus (`Tier 2 + Tier 1`)
5. **Fixed-Bidding Trick-Taking Card Play** (2022) — NooK (`Tier 1`)
6. **Small-Pool, Fixed-Set Commercial TCGs (<200 Cards)** (2026) — The Rogue AI (`Tier 3`)
7. **2D Fixed-Mechanic Procedural Real-Time Strategy** (2026) — Average Joe (`Tier 3`)
8. **Restricted-Roster 5v5 MOBAs** (2019) — OpenAI Five, 17-hero Dota 2 (`Tier 1`)
9. **Simulated Track Racing & Autonomous FPV Drone Racing** (2022–2023) — Sony GT Sophy, Swift (`Tier 1`)
10. **Classic 2D Arcade & Fixed-Engine Reflex Games** (2020) — Agent57 / MuZero (`Tier 3`)
11. **Encyclopedic Trivia & Short-Form Written Bluffing** (2011–2025) — IBM Watson, frontier LLMs (`Tier 1 + Tier 3`)
12. **Standard & Rule-Bound Cryptic Crosswords** (2021–2026) — Dr.Fill, Darmok (`Tier 1`)
13. **Lexical Tile & Deterministic Word / Grid-Logic Puzzles** (2002–2024) — Maven/Quackle, Morpion Solitaire MCTS, optimal grid solvers (`Tier 2 + Tier 3`)
14. **Closed-Grid Factory Sprints & Pure Transport-Network Tycoons** (2024–2026) — OpusSolver, AAAHogEx / OR routing (`Tier 3 + Tier 1`)
15. **Street-View Geolocation & Landmark-Heavy Photo Dating** (2023–2026) — PIGEON, GTPred (`Tier 1 + Tier 3`)
16. **Clean, In-Distribution Synthetic-Media Detection (Static Images)** (2025–2026) — MIRAGE-R1, AIFo (`Tier 3`)
17. **Closed-Set Environmental Sound Classification** (2021–2024) — ESC-50 audio classifiers (`Tier 3`)
18. **Unconstrained Interactive Text Persuasion** (2026) — Frontier LLMs (`Tier 1 + Tier 3`)

#### Unsolved Frontiers (26)
- **Group A — Core Games (19):** (1) Open-World Macro Production & Logistics (*Factorio Space Age*, *Satisfactory*, *Shapez 2*); (2) Spatial Procedural Permadeath Exploration (*Shattered Pixel Dungeon*, *NetHack*, *DCSS* win-rate); (3) Slow-Simulation Grand Strategy & Monster Wargames (*War in the East 2*, *HOI4*, *Civ* vs. elite humans, *Dominions 6*); (4) Few-Shot Adversarial Rule Mastery (*Blind Ludii*, *ZendoWorld*); (5) Uninstructed Lateral Puzzlehunts (*MIT Mystery Hunt*, *PuzzleWorld*, *EnigmaEval*); (6) Cultural Schelling-Point Games (*Wavelength*, *Just One*); (7) Free-Communication Hidden-Role Social Deduction (*Blood on the Clocktower*); (8) Open-Ended 3D Detective Investigation (*Shadows of Doubt*, *PuzzleMixEscape*); (9) Multiplayer Coalition & Negotiation (*Full-Press Diplomacy*, *OpenFront.io*); (10) Non-Verbal Ad-Hoc Human Cooperation (*Hanabi* w/ experts); (11) Imperfect-Info Team Signaling Under Eavesdropping (*Full-Bidding Bridge*, *Decrypto*); (12) **HIGH THREAT:** Large-Pool Expanding Text-Driven Card Games (*MTG*, *Yu-Gi-Oh!*, *Wild Hearthstone*); (13) Few-Shot Real-Time Adaptation to Human OOD Levels (*Trackmania COTD*, *Mario Maker 2*); (14) **HIGH THREAT:** Unrestricted Full-Roster PC 5v5 MOBAs vs. Championship Squads (*Dota 2*, *LoL*); (15) Real-Time 3D Adversarial Construction (*Fortnite Build Mode*); (16) Live Reactive 18-DoF Physics & VR (*Echo VR*, *Gorilla Tag*); (17) Persistent-World Survival Macro (*Rust*, *Tarkov*); (18) Persistent Human Economies & Politics (*EVE Online*); (19) Untethered Interactive Humanoid Sports.
- **Group B — Scoped Perceptual & Forensic (2):** (20) OOD & Degraded Synthetic-Media Forensics (*CharadesDF*, *Deepfake-Eval-2024*, *Shamshot*); (21) Unscripted Acoustic Reasoning & Sparse Cultural-Artifact Forensics (*Odd Echo*, *TAU*, *AUDITA*, *YearGuessr*, *Auctimate*).
- **Group C — Subjective & Creative (5):** (22) Static Word-Capped Formal Debate & Rhetoric; (23) Long-Form Original Fiction & Novels; (24) Elite Comedy & Satire (*New Yorker* caption finalists, stand-up); (25) Original Music Composition & Songwriting; (26) Original Fine Art & Visual Style Creation.

---

### 4. Prove Us Wrong

This scoreboard only stays sharp if researchers and domain specialists attack it:
- **Think we missed a knockout?** Open a [`Claim a Knockout`](https://github.com/SpeedySebas/superhuman-frontier/issues/new?template=submit-knockout.yml) issue or PR modifying [`data/categories.yaml`](https://github.com/SpeedySebas/superhuman-frontier/blob/main/data/categories.yaml).
- **Think a Tier 3 statistical extrapolation is too generous, or a carve-out is unfair?** File a [`Dispute a Verdict`](https://github.com/SpeedySebas/superhuman-frontier/issues/new?template=dispute-verdict.yml) issue.
- **Want RSS updates without joining another Discord?** Subscribe at [`/rss.xml`](https://speedysebas.github.io/superhuman-frontier/rss.xml).

What is the weakest classification on the board right now—and which of `#12` (Expanding TCGs) or `#14` (Full-Roster PC MOBAs) falls first in 2027?
