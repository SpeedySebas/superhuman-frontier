# Audit Log

All updates to `data/categories.yaml` get logged here and pushed out automatically to `/rss.xml`.

## [v1.1] - 2026-12-19 - Pokémon Showdown & Scientific Conjecturing Update (19 Fallen, 27 Still Human)

Added Fallen #19 (Pokémon Showdown ladders), expanded the scoreboard with a new 4th group (`Scientific Discovery`) for Unsolved #27, and added an early simultaneous-move footnote to Fallen #04.

### What Changed in v1.1

- Added **Fallen #19 — Simultaneous-Move Stochastic & Hidden-Set Battlers (Pokémon: Randbats, VGC, OU)**: Tier 3 statistical evidence (`statistical_extrapolation`) across Aug–Nov 2026 hobbyist self-play RL + search bots topping all three major Pokémon Showdown ladders under fair game rules — Jaxcalibur (Gen 9 Randbats #1, 2557 Elo peak, 95.3% GXE) followed by xTimeCrystalBot, Nessie123 (VGC Reg M-C Bo3 OTS #1), mikumiku37 (VGC Reg M-C Bo1 #1, 1857 Elo / 81.2% GXE), and Pokerus (Gen 9 OU #1 with an autonomous self-play teambuilder). Notes caveats that VGC bots piloted curated/human paste pools and Pokerus's teambuilding vs. battling split has not yet been formally ablated.
- Updated **Unsolved #12 — Large-Pool, Multi-Expansion Text-Driven Card Games (Magic: The Gathering, Yu-Gi-Oh!)**: added an explicit carve-out linking to Fallen #19 clarifying that fixed-ruleset compiled battle simulators like Pokémon Showdown do not cross off open-ended, natural-language card-text TCGs.
- Added **Unsolved #27 — Autonomous Scientific Conjecturing & Unifying Theory** (new `Scientific Discovery` group, `threat_level: medium`): tracks autonomous high-precision hypothesis generation without human filtering of >99% of raw candidates. Closest challenger: Anthropic's Claude Conjectures (Dec 17, 2026), which scanned genomics databases to yield ~2.3M raw leads (60,000 submitted for human review) curated by human biologists down to 270 conjectures backed by up to $100M in wet-lab grants (only 4 with preliminary cell-free support; TASTE eval still trails human researchers).
- Updated **Fallen #04 — Poker & Fixed-Rule Betting Games**: added a brief footnote citing exploitative Rock-Paper-Scissors opponent-modeling bots (e.g., *Iocaine Powder*, 1999) as an early simultaneous-move psychological exploitation milestone (no new category added).
- Explicitly excluded as separate categories: Metronome Battle (subsumed by Fallen #19) and OpenTTD (already covered under Fallen #14).

- **Post-v1.1 contradiction audit fixes (26 findings closed):**
  - Tightened governing bar from "reliably ties or beats" to **"reliably beats (strictly exceeds)"**; replaced short-match wording with the **Bayesian weight-of-evidence standard** (documenting OpenAI Five's 7,215-42 Arena record + modified rules, NooK's 800-deal / 67-of-80 duplicate-board sets, and Darmok's 6m 52s vs. Liam Hughes's 10m 05s error-free 30-clue *Times* final).
  - Removed all stale speed/typing/click-rate cap language; framed **Unsolved #22** strictly as an **asynchronous, word-capped written format**, and documented **two core fair-play rules** (full autonomy + no hidden-information cheats) plus **visible-state API vs. raw pixel/audio** rationale.
  - Updated **Fallen #10** (Go-Explore & LBC Atari world records instead of Agent57 baseline), **Fallen #16** (AIFo 97.05% + MIRAGE-R1 perceptual-ceiling justification), and **Fallen #17** (BEATs 98.1% Top-1 on ESC-50, `arXiv:2212.09058`).
  - Re-aligned proof tiers on **Fallen #02** (`statistical_extrapolation`), **Fallen #05** (`direct_h2h` + `statistical_extrapolation`), **Fallen #13** (`statistical_extrapolation` primary + `mathematical_proof`), and **Fallen #14** (`direct_h2h`, moved to 2024). Moved **Fallen #15** to 2023 (dropping unsupported GTPred superhuman claims), leaving **7 verified 2026 milestones** (#03, #06, #07, #12, #16, #18, #19).
  - Closed the 200-999 card gap by framing **Fallen #06** as *Small, Fixed-Set Trading Card Games (Single Set / Static Pool)* (dropping ambiguous `>97%` boss record wording) and **Unsolved #12** as *Large-Pool, Multi-Expansion Text-Driven Card Games (Rolling Expansions & Open Deckbuilding)*.
  - Fixed boundary links: unlinked Codenames from `fallen-13` on `unsolved-06`; added `fallen-18` and `fallen-11` carve-outs to `unsolved-07`; added `fallen-03`/`fallen-07` carve-outs to `unsolved-03`/`unsolved-04`; set `fallen-01` `decisive_year: 2017` and documented `decisive_year` as bundle end year.

## [v1.0] - 2026-12-17 - Initial Release (18 Fallen, 26 Still Human)

First public snapshot after two rounds of stress-testing the boundaries between the 18 fallen categories and the 26 still-human ones.

### What Changed During the 2026 Audit

- Stratego split (Ataraxos, Nov 2025 preprint; Nature Sept/Oct 2026): marked Hidden-Piece Grid Games (Stratego) as Fallen #3 after Ataraxos beat 4-time world champion Pim Niemeijer 15-4-1, while keeping 3D Detective Games & Escape Rooms (Unsolved #8) separate.
- Generals.io split (Average Joe, ICML 2026 workshop): accepted Tier 3 statistical evidence for 2D Grid Real-Time Strategy (Generals.io) as Fallen #7 (#1 public 1v1 ladder with an 81.5% win rate across 1,000 games under normal fog-of-war and server move/tick rules), while keeping Adapting Fast to Unseen Human Levels (Unsolved #13) open for blind human tracks like Trackmania Cup of the Day.
- Small vs. multi-expansion card games (The Rogue AI, Cyberpunk TCG, Dec 2026): accepted Tier 3 statistical evidence for Small, Fixed-Set Trading Card Games (Single Set / Static Pool) as Fallen #6 (#1 on ChoomBattler, 92-5 ladder, and 307-31 against the top two players), and flagged Large-Pool, Multi-Expansion Text-Driven Card Games (Magic: The Gathering, Yu-Gi-Oh!) as Unsolved #12 (close call).
- Cryptic crosswords vs. puzzlehunts (Darmok, UT Austin, Nov 2026): marked Standard & Cryptic Crosswords as Fallen #12 after Darmok solved the 30-clue 2026 Times Cryptic final in 6m 52s error-free (3m 13s faster than champion Liam Hughes; solving a clue that tripped up 14-time champ Mark Goodliffe), while Uninstructed Puzzlehunts (Unsolved #5) stayed open thanks to gaps on PuzzleWorld (18% vs. 44.4% human) and EnigmaEval.
- Live chat persuasion vs. asynchronous word-capped debate (arXiv:2606.16475, June 2026): marked Live Chat Persuasion (No Word Limit) as Fallen #18, while carving out Word-Capped Formal Debate (Unsolved #22, an asynchronous, word-capped written format) where AI dropped back to a statistical tie and failed to strictly beat elite debaters once message length was capped.
- Perception and media forensics splits: separated Street-View Geolocation (Fallen #15), Spotting Unedited AI Images (Fallen #16), and Sorting Everyday Sound Clips (Fallen #17) from Spotting Compressed Deepfakes & Unseen Generators (Unsolved #20) and Weird Sound Riddles & Unmarked Archival Photos (Unsolved #21).
- High-threat watchlist: marked Unsolved #12 (Huge Expanding Card Games) and Unsolved #14 (Full-Roster PC 5v5 MOBAs) as close calls based on near-misses from The Rogue AI and JueWu.
