# How We Judge What Counts

This list maps out where autonomous AI reliably beats (strictly exceeds) the **best human on Earth** (*Fallen*) and where top humans still win (*Still Human*), as of **December 19, 2026**.

The rules here try to stop two annoying things from happening at the same time: people claiming AI beat everything just because it beat average players or found a dumb shortcut, and people pretending nothing counts unless a TV network hosted a world title match.

---

## What Counts as "Superhuman"?

### Beating the Single Best Human, Not Average People

To move a category from **still human** to **fallen**, an AI has to reliably beat (strictly exceed) the best human player or expert on Earth. Beating average crowdworkers, beating 99.9% of casual players, or winning a cherry-picked fluke upset doesn't count.

*(Closed perceptual benchmarks: where no ranked world-#1 human championship exists—specifically unedited static AI-image detection in Fallen #16 and closed-set 50-class environmental sound classification in Fallen #17—Tier 3 accepts near-ceiling error rates such as 97.05% and 98.1% Top-1 accuracy that exceed the human perceptual and label-ambiguity ceiling. Crowd baselines like ESC-50's 81.3% are cited only as context, never treated as a world champion.)*

### Does the Type of AI Matter?

No. LLMs, reinforcement learning, tree search, SAT/MILP solvers, audio or vision classifiers, and messy multi-agent combos all count equally.

Two core fair-play rules apply across every category (plus perceptual-input rules where reading the scene is the core skill):

1. **Full runtime autonomy:** No human-in-the-loop play or live human coaching during matches/evaluations (which excludes hybrid human-assisted bots like *Shadowverse: Worlds Beyond*).
2. **No hidden-information cheats:** Reading hidden opponent cards, fog-of-war enemy positions, or unseen state out of game RAM or network packets (like reading Unity memory in *Return of the Obra Dinn* or *Gorilla Tag*, or emulator RAM in arcade titles) is a maphack, not playing the game.

**Visible-state APIs vs. raw pixels/audio:** Legal visible-state APIs are allowed in symbolic or discrete games where perception is not the core skill (TCGs, board games, routing tycoons). Raw visual and audio input is required in spatial, perceptual, and reflex categories where reading the scene *is* part of the game (3D detective games, *Fortnite* Build Mode, VR sports/combat).

There is no artificial APM or reaction-time cap. If a bot stays inside the game's actual physics and legal information rules and strictly beats the best humans on Earth, even at 1ms reaction time, it counts. (Category #22, *Word-Capped Formal Debate*, is defined as a distinct **asynchronous, word-capped written format** where both sides submit fixed-length prepared arguments per round—so typing speed is structurally irrelevant, not handicapped—separating it from unconstrained real-time chat in Fallen #18.)

### Does Accuracy Percentage Matter?

Nope — absolute accuracy percentage doesn't matter; beating the best humans on the category's real format and metric does.

If a noisy task is so hard that the best humans only get 60% right, a bot that reliably beats those top humans qualifies. On the flip side, getting 99% on a stripped-down toy version of a task doesn't cross off the real thing.

---

## What Kind of Proof Gets a Category Marked Fallen?

Any of these three:

### 1. Beating the Champ Head-to-Head (`direct_h2h`)

The AI beat the reigning world #1 or a world championship field under fair, regulated match rules under the **Bayesian weight-of-evidence standard**: short matches qualify when margin of victory, play quality, and corroborating performance make superhuman strength overwhelmingly likely (for example, OpenAI Five's 2-0 Bo3 vs. OG corroborated by its 7,215-42 / 99.4% public Arena record; Darmok's 6m 52s error-free *Times* final beating champion Liam Hughes's 10m 05s by 3m 13s; and NooK winning 67 of 80 duplicate-board sets across 800 deals against eight Bridge world champions). Cherry-picked flukes contradicting a losing record do not count.

Duplicate-board score comparisons against world champions facing the same deals and identical computer defenders (NooK, Fallen #5) carry both `direct_h2h` and `statistical_extrapolation` badges.

Examples: **AlphaGo** beating Lee Sedol and Ke Jie, **Ataraxos** beating 4-time Stratego world champion Pim Niemeijer 15-4-1, **Darmok** solving the 30-clue 2026 *Times* Cryptic Crossword final in 6m 52s error-free (3m 13s faster than champion Liam Hughes, while solving a clue that tripped up 14-time champ Mark Goodliffe), and **NooK** winning 67 of 80 duplicate sets (800 deals) against eight Bridge world champions in fixed-bidding declarer play.

### 2. Solving the Math (`mathematical_proof`)

The game is formally solved (weakly or strongly), or proven close enough to Nash equilibrium that the bot's worst-case mistakes are smaller than human error rates.

Examples: **Chinook** weakly solving Checkers in 2007, **Cepheus** basically weakly solving Heads-Up Limit Hold'em in 2015, and exact constraint/search solvers for formally solved sub-games like Wordle, Sudoku, Nonograms, and 2D Packing (inside Fallen #13, whose primary tier is `statistical_extrapolation` due to Scrabble/MCTS/Minesweeper).

### 3. Overwhelming Ladder or Study Stats (`statistical_extrapolation`)

Nobody held a formal title match, so instead there is massive quantitative evidence, like sustained #1 ranked ladder dominance over top human players, large controlled studies, rollout equity error comparisons, or near-ceiling perceptual benchmarks. It has to prove with **>95% probability** that the bot strictly exceeds the best human on Earth (or the human perceptual/label-ambiguity ceiling where no ranked world-#1 leaderboard exists).

Examples: **Average Joe** finishing #1 on the Generals.io public 1v1 ladder (81.5% win rate across 1,000 games, going 27-12 vs. the #1 human and 172-58 vs. the #2 human), **The Rogue AI** hitting #1 on ChoomBattler for Cyberpunk TCG's launch set (92-5 ladder, 94.8%; 307-31 / 90.8% against the top two players), **Jaxcalibur / xTimeCrystalBot / Nessie123 / mikumiku37 / Pokerus** topping all three major Pokémon Showdown ladders between Aug and Nov 2026, **Go-Explore** and **LBC** breaking Atari human world records, **Quackle and Maven** in Scrabble, **eXtreme Gammon** rollout equity error in Backgammon, **BEATs** (98.1%) on ESC-50, and **AIFo** (97.05%) / **MIRAGE-R1** on unedited static AI images.

---

## Why All the Carve-Outs?

Because narrow breakthroughs keep getting exaggerated into broad wins, and nobody should get credit for beating an easier neighbor.

Every **still human** category lists two things: the specific games or benchmarks that actually count (**what's in scope**), and the adjacent solved wins that **don't** cross it off (**carve-outs**), linked straight to the fallen category they came from.

A few examples from 2026:

- **Ataraxos** beating Stratego crossed off *Hidden-Piece Grid Games* (Fallen #3), and still left *3D Detective Games & Escape Rooms* (Unsolved #8) wide open.
- **The Rogue AI** sweeping Cyberpunk TCG's 150-card launch set crossed off *Small, Fixed-Set Trading Card Games (Single Set / Static Pool)* (Fallen #6), and hobbyist self-play RL + search bots topping all three major Pokémon Showdown ladders crossed off *Simultaneous-Move Stochastic & Hidden-Set Battlers* (Fallen #19), while leaving *Large-Pool, Multi-Expansion Text-Driven Card Games* like Magic: The Gathering (Unsolved #12, covering every multi-expansion rolling pool with open deckbuilding) open and marked as a close call.
- **Claude Conjectures** (Dec 17, 2026) scanned genomics databases for ~2.3M raw leads curated down to 270 conjectures by human biologists, so *Autonomous Scientific Conjecturing & Unifying Theory* (Unsolved #27) opened in our new `Scientific Discovery` group until models achieve high-precision hypothesis selection without human filtering.
- **Darmok** winning the *Times* Cryptic Championship crossed off *Standard & Cryptic Crosswords* (Fallen #12), while *Uninstructed Puzzlehunts* like MIT Mystery Hunt and PuzzleWorld (Unsolved #5) stayed open.
- Live chat persuasion fell to top LLMs in the June 2026 study (Fallen #18), while *Word-Capped Formal Debate* (Unsolved #22, a distinct asynchronous, word-capped written format) stayed open because AI dropped back to a statistical tie and failed to strictly beat elite debaters once message length was capped.

Timeline era placement uses `decisive_year`, defined as the end year of a category's milestone window (the year the final verified sub-domain in the bundle cleared the superhuman bar).

---

## How Do Categories Move or Get Split?

Everything goes through pull requests or issues checked against `data/schema.json`:

- Moving a category from **still human** to **fallen** takes solid proof under Tier 1, 2, or 3 on the real in-scope games, without tripping a carve-out or breaking fair-play rules.
- If someone shows a **fallen** call was premature or hides a harder sub-problem, we mark it contested or split the solved slice off so the harder part stays **still human**.
