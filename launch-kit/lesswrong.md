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

To make the boundary concrete and easy to argue against, I put together the **Superhuman AI Frontier** scoreboard ([live site](https://speedysebas.github.io/superhuman-frontier/), [GitHub repo](https://github.com/SpeedySebas/superhuman-frontier)) as a single PR-driven YAML dataset tracking **46 categories across games, sound and media forensics, writing, music, and art, and scientific discovery** as of **December 19, 2026**:

- 19 fallen categories where autonomous systems reliably tie or beat the single best human on earth.
- 27 still-human categories where top humans still come out ahead.

---

### 1. The rules: beating world #1 under three proof tiers

The bar here is the single best human on Earth, not average players, 99.9% of casuals, or one lucky upset. Any autonomous system counts (LLMs, RL, search, SAT/MILP solvers, classifiers, or hybrids), with one hard rule: no breaking the game's information rules (no reading hidden opponent cards, fog-of-war enemy positions, or unseen state out of RAM or network packets). No artificial APM or reaction-time cap applies; if a bot plays inside the game's physics and legal information rules and beats the best humans on Earth, even at 1ms reaction time, it wins.

A category moves to **fallen** as soon as it meets any of three proof tiers:

1. Direct head-to-head match proof (`direct_h2h`). The bot beat the reigning world #1 or a championship field in regulated, fair matches over a real sample. Examples include AlphaGo vs. Lee Sedol and Ke Jie, Ataraxos beating 4-time Stratego world champion Pim Niemeijer 15-4-1, Darmok beating 14-time champ Mark Goodliffe in the 2026 *Times* Cryptic final with zero mistakes, and NooK beating eight Bridge world champions in fixed-bidding declarer play.
2. Mathematical or game-theoretic solve (`mathematical_proof`). The game is formally weakly or strongly solved, or proven near-Nash optimal with bounded exploitability below human errors. Examples include Chinook weakly solving Checkers (2007) and Cepheus effectively solving Heads-Up Limit Hold'em (2015).
3. Overwhelming statistical proof (`statistical_extrapolation`). Nobody staged a championship match, yet massive quantitative evidence (like sustained #1 public ladder dominance or large controlled studies) proves with >95% probability that the bot is at least as strong as the world's best human. Examples include Average Joe finishing #1 on Generals.io, The Rogue AI dominating Cyberpunk TCG's launch set on ChoomBattler, hobbyist self-play RL + search bots topping all three major Pokémon Showdown ladders (Fallen #19), Quackle and Maven in Scrabble, eXtreme Gammon equity error in Backgammon, ESC-50 sound classifiers, and MIRAGE-R1 / AIFo on unedited static AI images.

---

### 2. Why we split categories during the 2026 audit

Before calling this v1.0, I ran the list through two audit passes against the 2026 wave of results. Every time a bot cleared a narrow slice of a harder category, we forced a binary call: either check off the whole thing, or split out the exact solved slice and attach a carve-out link on the harder category left open.

Here is how those splits shook out:

1. Stratego vs. 3D detective games. Ataraxos ([arXiv:2511.07312](https://arxiv.org/abs/2511.07312)) beat Pim Niemeijer 15-4-1 in Sept/Oct 2026 (*Nature*). That crossed off **Fallen #3 (Hidden-Piece Grid Games)** under Tier 1, while leaving **Unsolved #8 (3D Detective Games & Escape Rooms)** open, where vision-language models still score 9.1% vs. 100% human on hard PuzzleMixEscape rooms ([arXiv:2612.00725](https://arxiv.org/abs/2612.00725)).
2. Generals.io vs. unseen human levels. Average Joe ([arXiv:2606.23348](https://arxiv.org/abs/2606.23348), ICML 2026 workshop) trained with JAX self-play PPO and won 81.5% across 1,000 public 1v1 ladder games (27-12 vs. #1 human, 172-58 vs. #2 human) under human vision and click-speed limits. That cleared Tier 3 stats for **Fallen #7 (2D Grid Real-Time Strategy)**, while preserving **Unsolved #13 (Adapting Fast to Unseen Human Levels)** for blind human tracks like Trackmania Cup of the Day and Super Mario Maker 2.
3. Small launch-set TCGs vs. expanding 1,000+ card TCGs. The Rogue AI ([ChoomBattler](https://choombattler.com), Dec 2026) played through the standard public API without hidden-hand access, hit #1 (>97% boss record), and went 307-31 (90.8%) against the top two Bo3 and Bo1 players. That knocked off **Fallen #6 (Small-Set Trading Card Games <200 Cards)** via Tier 3, and immediately flagged **Unsolved #12 (Huge Expanding Card Games like Magic: The Gathering and Yu-Gi-Oh!)** as a high-threat close call.
4. Cryptic crosswords vs. uninstructed puzzlehunts. Darmok ([arXiv:2611.13557](https://arxiv.org/abs/2611.13557), UT Austin, Nov 2026) solved the 2026 *Times* Cryptic Championship final nearly three minutes faster than Mark Goodliffe with zero errors. That closed out **Fallen #12 (Standard & Cryptic Crosswords)**, while leaving **Unsolved #5 (Uninstructed Puzzlehunts)** open (AI scores ~39.3% on EnigmaEval [[arXiv:2502.08859](https://arxiv.org/abs/2502.08859)] and 18% vs. 44.4% human on ICLR 2026 PuzzleWorld [[arXiv:2506.06211](https://arxiv.org/abs/2506.06211)]).
5. Live chat persuasion vs. word-capped debate. In the June 2026 study ([arXiv:2606.16475](https://arxiv.org/abs/2606.16475)), top LLMs beat coached elite debaters by +4.1 percentage points and pro canvassers by +10.8 percentage points in unconstrained live chat, crossing off **Fallen #18**. Yet once message length and response speed were equalized, AI fell back to a tie, keeping **Unsolved #22 (Word-Capped Formal Debate)** open.
6. Pokémon Showdown vs. prose-driven TCGs (v1.1). Between August and November 2026, hobbyist self-play RL + search bots topped all three major Pokémon Showdown ladders fairly: [Jaxcalibur](https://www.smogon.com/forums/threads/jaxcalibur-a-gen-9-randbats-bot-that-reached-1-on-the-ladder.3787537/) (Gen 9 Randbats #1, 2557 Elo peak, 95.3% GXE) followed by [xTimeCrystalBot](https://pokemonshowdown.com/users/xtimecrystalbot), [Nessie123](https://www.smogon.com/forums/threads/nessie123-an-ots-vgc-bot-that-topped-the-reg-m-c-bo3-ladder.3789213/) (VGC Reg M-C Bo3 OTS #1), [mikumiku37](https://www.smogon.com/forums/threads/mikumiku37-a-self-play-vgc-bot-reached-1-on-the-vgc-reg-m-c-ladder.3789199/) (VGC Reg M-C Bo1 #1, 1857 Elo / 81.2% GXE), and [Pokerus](https://www.smogon.com/forums/threads/pokerus-selfplay-teambuilder-bot-reached-1-on-gen9-ou-ladder.3790884/) (Gen 9 OU #1 with an autonomous from-scratch teambuilder). Caveat: VGC bots piloted curated/human paste pools and Pokerus's teambuilding vs. battling split is not yet ablated. That adds **Fallen #19** under Tier 3, while explicitly carving it out of **Unsolved #12** (fixed compiled simulators != open-ended natural-language card-text TCGs). We also added **Unsolved #27 (Autonomous Scientific Conjecturing & Unifying Theory)** in a new `Scientific Discovery` group after Anthropic's [Claude Conjectures](https://www.anthropic.com/conjectures) (Dec 17, 2026) required human biologists to curate ~2.3M raw genomics leads down to 270 conjectures (only 4 with preliminary cell-free support; TASTE eval still trails human researchers), and noted *Iocaine Powder* (1999) as an early RPS footnote under Fallen #04.

---

### 3. The complete list (19 fallen, 27 still human)

#### Fallen (19)
1. Classic Open-Board Strategy Games (Chess, Go, Checkers), 1994-2017: Chinook, Deep Blue/Stockfish, Logistello/Edax, AlphaGo, Elmo/AlphaZero (Tier 1 + Tier 2)
2. Dice Board Games (Backgammon), 1995-2010: TD-Gammon, GNU Backgammon, eXtreme Gammon (Tier 3 + Tier 1)
3. Hidden-Piece Grid Games (Stratego), 2026: Ataraxos (Tier 1)
4. Poker & Fixed-Rule Betting Games, 2015-2019: Cepheus, Libratus/DeepStack, Pluribus (Tier 2 + Tier 1; incl. 1999 *Iocaine Powder* RPS footnote)
5. Bridge Card Play (With Fixed Bidding), 2022: NooK (Tier 1)
6. Small-Set Trading Card Games (<200 Cards), 2026: The Rogue AI (Tier 3)
7. 2D Grid Real-Time Strategy (Generals.io), 2026: Average Joe (Tier 3)
8. Small-Roster 5v5 MOBAs (17-Hero Dota 2), 2019: OpenAI Five (Tier 1)
9. Known-Track Sim Racing & FPV Drone Racing, 2022-2023: Sony GT Sophy, Swift (Tier 1)
10. Classic 2D Arcade & Reflex Games (Atari 57), 2020: Agent57 / MuZero (Tier 3)
11. Trivia & Short-Form Fake Answers (Jeopardy!, Fibbage), 2011-2025: IBM Watson, top LLMs (Tier 1 + Tier 3)
12. Standard & Cryptic Crosswords, 2021-2026: Dr.Fill, Darmok (Tier 1)
13. Word Tile & Deterministic Logic Puzzles (Scrabble, Sudoku), 2002-2024: Maven/Quackle, Morpion Solitaire MCTS, grid solvers (Tier 2 + Tier 3)
14. Small-Grid Factory Puzzles & Transport Routing (Opus Magnum, OpenTTD), 2024-2026: OpusSolver, AAAHogEx / OR routing (Tier 3 + Tier 1)
15. Street-View Geolocation & Landmark Photo Dating (GeoGuessr), 2023-2026: PIGEON, GTPred (Tier 1 + Tier 3)
16. Spotting Unedited AI Images, 2025-2026: MIRAGE-R1, AIFo (Tier 3)
17. Sorting Everyday Sound Clips (ESC-50), 2021-2024: ESC-50 audio classifiers (Tier 3)
18. Live Chat Persuasion (No Word Limit), 2026: Top LLMs (Tier 1 + Tier 3)
19. Simultaneous-Move Stochastic & Hidden-Set Battlers (Pokémon: Randbats, VGC, OU), 2026: Jaxcalibur / xTimeCrystalBot, Nessie123 / mikumiku37, Pokerus (Tier 3)

#### Still Human (27)
- Games (19): (1) Open-World Factory Logistics (Factorio Space Age, Satisfactory, Shapez 2); (2) Permadeath Dungeon Survival Streaks (Shattered Pixel Dungeon, NetHack, DCSS); (3) Grand Strategy & Monster Wargames (War in the East 2, HOI4, Civ vs. elite humans, Dominions 6); (4) Learning Brand-New Board Games on the Fly (Blind Ludii, ZendoWorld); (5) Uninstructed Puzzlehunts (MIT Mystery Hunt, PuzzleWorld, EnigmaEval); (6) Reading the Room & Cultural Vibe Games (Wavelength, Just One); (7) Open-Chat Social Deduction (Blood on the Clocktower); (8) 3D Detective Games & Escape Rooms (Shadows of Doubt, PuzzleMixEscape); (9) Multiplayer Alliances & Backstabbing (Full-Press Diplomacy, OpenFront.io); (10) Silent Co-Op With Random Human Experts (Hanabi, Overcooked!); (11) Coded Team Signaling While Rivals Listen (Full Bridge, Decrypto); (12) Huge Expanding Card Games (Magic: The Gathering, Yu-Gi-Oh!, Wild Hearthstone) [close call]; (13) Adapting Fast to Unseen Human Levels (Trackmania COTD, Mario Maker 2); (14) Full-Roster PC 5v5 MOBAs (Dota 2, League of Legends) [close call]; (15) Real-Time 3D Combat Building (Fortnite Build Mode); (16) Live Physics VR Sports & Combat (Echo VR, Gorilla Tag); (17) Wipe-Long Multiplayer Survival (Rust, Escape from Tarkov); (18) Live MMO Economies & Alliance Politics (EVE Online); (19) Untethered Humanoid Sports.
- Sound & Fakes (2): (20) Spotting Compressed Deepfakes & Unseen Generators (CharadesDF, Deepfake-Eval-2024, Shamshot); (21) Weird Sound Riddles & Unmarked Archival Photos (Odd Echo, TAU, AUDITA, YearGuessr, Auctimate).
- Writing, Art & Debate (5): (22) Word-Capped Formal Debate; (23) Full-Length Original Novels; (24) Top-Tier Comedy & Satire (New Yorker captions, stand-up); (25) Original Songwriting & Music Composition; (26) Inventing Original Art Styles & Fine Art.
- Scientific Discovery (1): (27) Autonomous Scientific Conjecturing & Unifying Theory (closest challenger: Anthropic Claude Conjectures, Dec 2026).

---

### 4. Prove us wrong

This scoreboard is meant to be attacked:

- Think we missed a real knockout? Open a [Claim a Knockout](https://github.com/SpeedySebas/superhuman-frontier/issues/new?template=submit-knockout.yml) issue or send a PR to [`data/categories.yaml`](https://github.com/SpeedySebas/superhuman-frontier/blob/main/data/categories.yaml).
- Think a Tier 3 statistical call is too generous, or a carve-out is unfair? Open a [Dispute a Verdict](https://github.com/SpeedySebas/superhuman-frontier/issues/new?template=dispute-verdict.yml) issue.
- Want updates without joining another Discord? There is an RSS feed at [`/rss.xml`](https://speedysebas.github.io/superhuman-frontier/rss.xml).

Which category on this list looks weakest right now, and which of #12 (Expanding TCGs) or #14 (Full-Roster PC MOBAs) falls first in 2027?
