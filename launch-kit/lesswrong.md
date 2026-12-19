# LessWrong Launch Draft

Target: LessWrong (AI / Forecasting / Capabilities)
Attach or embed: `launch-kit/scoreboard-graphic.png`
Live site: https://speedysebas.github.io/superhuman-frontier/
Repo: https://github.com/SpeedySebas/superhuman-frontier
How it's judged: https://speedysebas.github.io/superhuman-frontier/methodology/
Audit notes: https://speedysebas.github.io/superhuman-frontier/audit-log/

---

## Title Options

1. **19 Fallen, 27 Still Human: A Falsifiable Map of Superhuman AI (Dec 2026)**
2. **Prove Us Wrong: Tracking the 27 Tasks Where Top Humans Still Beat AI**

---

## Post Body (Ready to Paste)

Arguments about how close AI is to beating humans across the board usually go in circles for two reasons. Either someone declares an entire domain solved after a model beats average crowdworkers or exploits a loophole, or someone keeps raising the bar forever because nobody hosted a formal televised world championship match.

To make the boundary concrete and easy to argue against, I put together the **Superhuman AI Frontier** scoreboard ([live site](https://speedysebas.github.io/superhuman-frontier/), [GitHub repo](https://github.com/SpeedySebas/superhuman-frontier)) as a single PR-driven YAML dataset tracking **46 categories across games, sound and media forensics, writing, music, and art, and scientific discovery** (v1.1, as of **December 19, 2026**):

- 19 fallen categories where autonomous systems reliably beat (strictly exceed) the single best human on Earth.
- 27 still-human categories where top humans still come out ahead.

---

### 1. The rules: strictly beating world #1 under three proof tiers

The bar here is strictly beating the single best human on Earth, not average players, 99.9% of casuals, or a cherry-picked fluke upset. *(Narrow closed-benchmark note: where no ranked world-#1 human championship exists—unedited static AI stills in Fallen #16 and closed-set ESC-50 audio in Fallen #17—Tier 3 accepts near-ceiling error rates such as 97.05% and 98.1% Top-1 accuracy that exceed the human perceptual and label-ambiguity ceiling. ESC-50's 81.3% crowd baseline is cited only as context, never treated as a world champion.)*

Any autonomous system counts (LLMs, RL, search, SAT/MILP solvers, classifiers, or hybrids), subject to two core fair-play rules: (1) full runtime autonomy (no human-in-the-loop play or coaching), and (2) no hidden-information cheats (no reading hidden opponent cards, fog-of-war enemy positions, or unseen state out of RAM or network packets). Legal visible-state APIs are allowed in symbolic/discrete games (TCGs, board games, routing tycoons); raw visual/audio input is required where scene reading is part of the core skill (3D detective games, *Fortnite* Build Mode, VR). No artificial APM or reaction-time cap applies.

A category moves to **fallen** as soon as it meets any of three proof tiers:

1. Direct head-to-head match proof (`direct_h2h`). Evaluated under the **Bayesian weight-of-evidence standard**: short matches qualify when margin of victory, play quality, and corroborating performance make superhuman strength overwhelmingly likely (e.g., OpenAI Five's 2-0 Bo3 vs. OG corroborated by its 7,215-42 / 99.4% public Arena record; Darmok's 6m 52s error-free 30-clue *Times* final beating champion Liam Hughes's 10m 05s by 3m 13s; NooK winning 67 of 80 duplicate-board sets across 800 deals against eight Bridge world champions). Cherry-picked flukes contradicting a losing record do not count.
2. Mathematical or game-theoretic solve (`mathematical_proof`). The game is formally weakly or strongly solved, or proven near-Nash optimal with bounded exploitability below human errors. Examples include Chinook weakly solving Checkers (2007), Cepheus effectively solving Heads-Up Limit Hold'em (2015), and exact constraint/search solves for Wordle, Sudoku, Nonograms, and 2D Packing (inside Fallen #13).
3. Overwhelming statistical proof (`statistical_extrapolation`). Nobody staged a championship match, yet massive quantitative evidence (sustained #1 public ladder dominance, large controlled studies, rollout equity error bounds, or near-ceiling perceptual benchmarks) proves with >95% probability that the bot strictly exceeds the world's best human. Examples include Average Joe finishing #1 on Generals.io, The Rogue AI dominating Cyberpunk TCG's static launch set on ChoomBattler, Pokémon Showdown ladder bots (Fallen #19), Go-Explore and LBC breaking Atari human world records, Quackle and Maven in Scrabble, eXtreme Gammon equity error in Backgammon, BEATs (98.1%) on ESC-50, and AIFo (97.05%) / MIRAGE-R1 on unedited static AI images.

---

### 2. Why I split categories during the 2026 audit (and v1.1 update)

Before publishing v1.1, I ran the list through adversarial audit passes against 2026 results. Every time a bot cleared a narrow slice of a harder category, I forced a binary call: either check off the whole thing, or split out the exact solved slice and attach a carve-out link on the harder category left open.

Here is how the 2026 splits shook out:

1. Stratego vs. 3D detective games. Ataraxos ([arXiv:2511.07312](https://arxiv.org/abs/2511.07312), Nov 2025 preprint; *Nature*, Sept/Oct 2026) beat Pim Niemeijer 15-4-1. That crossed off **Fallen #3 (Hidden-Piece Grid Games)** under Tier 1, while leaving **Unsolved #8 (3D Detective Games & Escape Rooms)** open, where vision-language models still score 9.1% vs. 100% human across 94 PuzzleMixEscape levels ([arXiv:2612.00725](https://arxiv.org/abs/2612.00725)).
2. Generals.io vs. unseen human levels. Average Joe ([arXiv:2606.23348](https://arxiv.org/abs/2606.23348), ICML 2026 workshop) trained with JAX self-play PPO and won 81.5% across 1,000 public 1v1 ladder games (27-12 vs. #1 human, 172-58 vs. #2 human) under normal fog-of-war visibility and the game server's built-in move/tick rules (with action pacing comparable to top humans). That cleared Tier 3 stats for **Fallen #7 (2D Grid Real-Time Strategy)**, while preserving **Unsolved #13 (Adapting Fast to Unseen Human Levels)** for blind human tracks like Trackmania Cup of the Day and Super Mario Maker 2.
3. Static single-set TCGs & Pokémon Showdown vs. multi-expansion text-driven TCGs. The Rogue AI ([ChoomBattler](https://choombattler.com), Dec 2026) played through the standard visible-state API without hidden-hand access, hit #1 (92-5 ladder, 94.8%), and went 307-31 (90.8%) against the top two Bo3 and Bo1 players—knocking off **Fallen #6 (Small, Fixed-Set Trading Card Games: Single Set / Static Pool)**. Hobbyist self-play RL + search bots also topped all three major Pokémon Showdown ladders between Aug and Nov 2026 (**Fallen #19**, noting curated VGC pastes and unablated Pokerus teambuilding). Both leave **Unsolved #12 (Large-Pool, Multi-Expansion Text-Driven Card Games)**—covering every multi-expansion rolling pool with open deckbuilding—flagged as a high-threat close call.
4. Cryptic crosswords vs. uninstructed puzzlehunts. Darmok ([arXiv:2611.13557](https://arxiv.org/abs/2611.13557), UT Austin, Oct/Nov 2026) solved the 30-clue 2026 *Times* Cryptic Championship final in 6m 52s error-free (3m 13s faster than champion Liam Hughes's 10m 05s, solving visual wordplay `"SNARF"` that tripped up 14-time champ Mark Goodliffe). That closed out **Fallen #12 (Standard & Cryptic Crosswords)**, while leaving **Unsolved #5 (Uninstructed Puzzlehunts)** open (AI scores ~39.3% on EnigmaEval [[arXiv:2502.08859](https://arxiv.org/abs/2502.08859)]—which publishes no numeric % human baseline—and 18% vs. 44.4% human on ICLR 2026 PuzzleWorld [[arXiv:2506.06211](https://arxiv.org/abs/2506.06211)]).
5. Live chat persuasion vs. asynchronous, word-capped debate. In the June 2026 study ([arXiv:2606.16475](https://arxiv.org/abs/2606.16475)), top LLMs beat coached elite debaters by +4.1 percentage points and pro canvassers by +10.8 percentage points in unconstrained live chat, crossing off **Fallen #18**. Yet in the distinct **asynchronous, word-capped written format** (where both sides submit fixed-length prepared arguments per round so typing speed is structurally irrelevant), AI fell back to a statistical tie and failed to strictly beat elites, keeping **Unsolved #22 (Word-Capped Formal Debate)** open.
6. New `Scientific Discovery` group (**Unsolved #27**). Anthropic's *Claude Conjectures* (Dec 17, 2026) generated ~2.3M raw genomics leads (60,000 submitted for review) curated by human biologists down to 270 conjectures (only 4 with preliminary cell-free support), keeping autonomous high-precision hypothesis selection open.

---

### 3. The complete list (19 fallen, 27 still human)

#### Fallen (19)
1. Classic Open-Board Strategy Games (Chess, Go, Checkers, Othello, Shogi), 1994-2017: Chinook, Deep Blue/Stockfish, Logistello/Edax, AlphaGo, Elmo/AlphaZero (Tier 1 + Tier 2)
2. Dice Board Games (Backgammon), 1995-2010: TD-Gammon, GNU Backgammon, eXtreme Gammon (Tier 3)
3. Hidden-Piece Grid Games (Stratego), 2026: Ataraxos (Tier 1)
4. Poker & Fixed-Rule Betting Games, 2015-2019: Cepheus, Libratus/DeepStack, Pluribus (Tier 2 + Tier 1)
5. Bridge Card Play (With Fixed Bidding), 2022: NooK — 800 deals, 67/80 duplicate sets (Tier 1 + Tier 3)
6. Small, Fixed-Set Trading Card Games (Single Set / Static Pool), 2026: The Rogue AI (Tier 3)
7. 2D Grid Real-Time Strategy (Generals.io), 2026: Average Joe (Tier 3)
8. Small-Roster 5v5 MOBAs (17-Hero Dota 2), 2019: OpenAI Five — 2-0 vs. OG + 99.4% Arena (Tier 1)
9. Known-Track Sim Racing & FPV Drone Racing, 2022-2023: Sony GT Sophy, Swift (Tier 1)
10. Classic 2D Arcade & Reflex Games (Atari 57), 2020-2023: Go-Explore, LBC (24 human world records), deterministic arcade controllers (Tier 3)
11. Trivia & Short-Form Fake Answers (Jeopardy!, Fibbage), 2011-2025: IBM Watson, top LLMs (Tier 1 + Tier 3)
12. Standard & Cryptic Crosswords, 2021-2026: Dr.Fill, Darmok (Tier 1)
13. Word Tile & Deterministic Logic Puzzles (Scrabble, Sudoku), 2002-2024: Maven/Quackle, Morpion Solitaire MCTS, grid solvers (Tier 3 + Tier 2)
14. Small-Grid Factory Puzzles & Transport Routing (Opus Magnum, OpenTTD), 2024: OpusSolver, AAAHogEx / OR routing context (Tier 1)
15. Street-View Geolocation (GeoGuessr), 2023: PIGEON (Tier 1 + Tier 3)
16. Spotting Unedited AI Images, 2025-2026: MIRAGE-R1, AIFo (97.05%) (Tier 3)
17. Sorting Everyday Sound Clips (ESC-50), 2021-2024: BEATs (98.1%) and audio transformers/CNNs (Tier 3)
18. Live Chat Persuasion (No Word Limit), 2026: Top LLMs (Tier 1 + Tier 3)
19. Simultaneous-Move Stochastic & Hidden-Set Battlers (Pokémon: Randbats, VGC, OU), 2026: Jaxcalibur, xTimeCrystalBot, Nessie123, mikumiku37, Pokerus (Tier 3)

#### Still Human (27)
- Games (19): (1) Open-World Factory Logistics (Factorio, Shapez 2, Satisfactory); (2) Permadeath Dungeon Survival Streaks (NetHack, DCSS, Shattered Pixel Dungeon 9-challenge); (3) Grand Strategy & Monster Wargames (Civ, HOI4, War in the East 2, Dominions 6); (4) Learning Brand-New Board Games on the Fly (Blind Ludii, ZendoWorld); (5) Uninstructed Puzzlehunts (MIT Mystery Hunt, PuzzleWorld, Puzzled Pint, PUZZDLE, EnigmaEval); (6) Reading the Room & Cultural Vibe Games (Wavelength, Just One, Read the Room, scrandle, TierDrop); (7) Open-Chat Social Deduction (Blood on the Clocktower, Werewolf); (8) 3D Detective Games & Escape Rooms (Shadows of Doubt, PuzzleMixEscape); (9) Multiplayer Alliances & Backstabbing (Full-Press Diplomacy, OpenFront.io); (10) Silent Co-Op With Random Human Experts (Hanabi, Overcooked!); (11) Coded Team Signaling While Rivals Listen (Full Bridge, Decrypto); (12) Large-Pool, Multi-Expansion Text-Driven Card Games (Magic: The Gathering, Yu-Gi-Oh!, Wild Hearthstone) [close call]; (13) Adapting Fast to Unseen Human Levels (Trackmania COTD, Mario Maker 2); (14) Full-Roster PC 5v5 MOBAs (Dota 2, League of Legends) [close call]; (15) Real-Time 3D Combat Building (Fortnite Build Mode); (16) Live Physics VR Sports & Combat (Echo VR, Gorilla Tag); (17) Wipe-Long Multiplayer Survival (Rust, Escape from Tarkov); (18) Live MMO Economies & Alliance Politics (EVE Online); (19) Untethered Humanoid Sports (Tennis, Soccer, Table Tennis).
- Sound & Fakes (2): (20) Spotting Compressed Deepfakes & Unseen Generators (CharadesDF, Deepfake-Eval-2024, Shamshot); (21) Weird Sound Riddles & Unmarked Archival Photos (The Sound, Odd Echo, TAU, AUDITA, YearGuessr, Auctimate).
- Writing, Art & Debate (5): (22) Word-Capped Formal Debate; (23) Full-Length Original Novels; (24) Top-Tier Comedy & Satire (stand-up, The New Yorker caption contest, Quiplash / That THAT Game); (25) Original Songwriting & Music Composition; (26) Inventing Original Art Styles & Fine Art.
- Scientific Discovery (1): (27) Autonomous Scientific Conjecturing & Unifying Theory (Claude Conjectures).

---

### 4. Prove us wrong

This scoreboard is meant to be attacked:

- Think I missed a real knockout? Open a [Claim a Knockout](https://github.com/SpeedySebas/superhuman-frontier/issues/new?template=submit-knockout.yml) issue or send a PR to [`data/categories.yaml`](https://github.com/SpeedySebas/superhuman-frontier/blob/main/data/categories.yaml).
- Think a Tier 3 statistical call is too generous, or a carve-out is unfair? Open a [Dispute a Verdict](https://github.com/SpeedySebas/superhuman-frontier/issues/new?template=dispute-verdict.yml) issue.
- Want updates without joining another Discord? There is an RSS feed at [`/rss.xml`](https://speedysebas.github.io/superhuman-frontier/rss.xml).

Which category on this list looks weakest right now, and which of #12 (Multi-Expansion TCGs) or #14 (Full-Roster PC MOBAs) falls first in 2027?
