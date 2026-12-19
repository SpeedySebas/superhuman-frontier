# How We Judge What Counts

This list maps out where autonomous AI reliably ties or beats the **best human on Earth** (*Fallen*) and where top humans still win (*Still Human*), as of **December 19, 2026**.

The rules here try to stop two annoying things from happening at the same time: people claiming AI beat everything just because it beat average players or found a dumb shortcut, and people pretending nothing counts unless a TV network hosted a world title match.

---

## What Counts as "Superhuman"?

### Beating the Single Best Human, Not Average People

To move a category from **still human** to **fallen**, an AI has to reliably match or beat the best human player or expert on earth. Beating average crowdworkers, beating 99.9% of casual players, or winning one lucky best-of-one upset doesn't count.

### Does the Type of AI Matter?

No. LLMs, reinforcement learning, tree search, SAT/MILP solvers, audio or vision classifiers, and messy multi-agent combos all count equally.

There is one hard fair-play rule: no breaking the game's information rules. Reading hidden opponent cards, fog-of-war enemy positions, or unseen state out of game RAM or network packets (like reading Unity memory in *Return of the Obra Dinn* or *Gorilla Tag*) is a maphack, not playing the game.

There is no artificial APM or reaction-time cap. If a bot stays inside the game's actual physics and legal information rules and beats the best humans on Earth, even at 1ms reaction time, it counts. (Category #22, Word-Capped Formal Debate, keeps its word limit only because equal-length text is literally what defines that category vs. unconstrained live chat in Fallen #18.)

### Does Accuracy Percentage Matter?

Nope. Only beating the best humans matters.

If a noisy task is so hard that the best humans only get 60% right, a bot that reliably beats those top humans qualifies. On the flip side, getting 99% on a stripped-down toy version of a task doesn't cross off the real thing.

---

## What Kind of Proof Gets a Category Marked Fallen?

Any of these three:

### 1. Beating the Champ Head-to-Head (`direct_h2h`)

The AI beat the reigning world #1 or a world championship field under fair, regulated match rules over enough games that it wasn't a fluke.

Examples: **AlphaGo** beating Lee Sedol and Ke Jie, **Ataraxos** beating 4-time Stratego world champion Pim Niemeijer 15-4-1, **Darmok** solving the 2026 *Times* Cryptic Crossword final nearly three minutes faster than 14-time champ Mark Goodliffe with zero mistakes, and **NooK** beating eight Bridge world champions in fixed-bidding declarer play.

### 2. Solving the Math (`mathematical_proof`)

The game is formally solved (weakly or strongly), or proven close enough to Nash equilibrium that the bot's worst-case mistakes are smaller than human error rates.

Examples: **Chinook** weakly solving Checkers in 2007, **Cepheus** basically weakly solving Heads-Up Limit Hold'em in 2015, and exact search solvers for deterministic grid puzzles and finite-dictionary word games.

### 3. Overwhelming Ladder or Study Stats (`statistical_extrapolation`)

Nobody held a formal title match, so instead there is massive quantitative evidence, like sustained #1 ranked ladder dominance over top human players, large controlled studies, or rollout equity error comparisons. It has to prove with **>95% probability** that the bot is at least as good as the best human on earth.

Examples: **Average Joe** finishing #1 on the Generals.io public 1v1 ladder (81.5% win rate across 1,000 games, going 27-12 vs. the #1 human and 172-58 vs. the #2 human), **The Rogue AI** hitting #1 on ChoomBattler for Cyberpunk TCG's launch set (90.8% across 338 games against the top two players), **Jaxcalibur / xTimeCrystalBot / Nessie123 / mikumiku37 / Pokerus** topping all three major Pokémon Showdown ladders between Aug and Nov 2026, **Quackle and Maven** in Scrabble, **eXtreme Gammon** rollout equity error in Backgammon, **ESC-50** sound classifiers, and **MIRAGE-R1 / AIFo** on unedited static AI images.

---

## Why All the Carve-Outs?

Because narrow breakthroughs keep getting exaggerated into broad wins, and nobody should get credit for beating an easier neighbor.

Every **still human** category lists two things: the specific games or benchmarks that actually count (**what's in scope**), and the adjacent solved wins that **don't** cross it off (**carve-outs**), linked straight to the fallen category they came from.

A few examples from 2026:

- **Ataraxos** beating Stratego crossed off *Hidden-Piece Grid Games* (Fallen #3), and still left *3D Detective Games & Escape Rooms* (Unsolved #8) wide open.
- **The Rogue AI** sweeping Cyberpunk TCG's 150-card launch set crossed off *Small-Set Trading Card Games (<200 Cards)* (Fallen #6), and hobbyist self-play RL + search bots topping all three major Pokémon Showdown ladders crossed off *Simultaneous-Move Stochastic & Hidden-Set Battlers* (Fallen #19), while leaving *Huge Expanding Card Games* like Magic: The Gathering (Unsolved #12) open, though marked as a close call.
- **Claude Conjectures** (Dec 17, 2026) scanned genomics databases for ~2.3M raw leads curated down to 270 conjectures by human biologists, so *Autonomous Scientific Conjecturing & Unifying Theory* (Unsolved #27) opened in our new `Scientific Discovery` group until models achieve high-precision hypothesis selection without human filtering.
- **Darmok** winning the *Times* Cryptic Championship crossed off *Standard & Cryptic Crosswords* (Fallen #12), while *Uninstructed Puzzlehunts* like MIT Mystery Hunt and PuzzleWorld (Unsolved #5) stayed open.
- Live chat persuasion fell to top LLMs in the June 2026 study (Fallen #18), while *Word-Capped Formal Debate* (Unsolved #22) stayed open because AI dropped back to a tie once length and typing speed were capped.

---

## How Do Categories Move or Get Split?

Everything goes through pull requests or issues checked against `data/schema.json`:

- Moving a category from **still human** to **fallen** takes solid proof under Tier 1, 2, or 3 on the real in-scope games, without tripping a carve-out or breaking fair-play rules.
- If someone shows a **fallen** call was premature or hides a harder sub-problem, we mark it contested or split the solved slice off so the harder part stays **still human**.
