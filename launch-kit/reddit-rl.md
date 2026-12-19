# Reddit Draft - r/reinforcementlearning

Target: `r/reinforcementlearning`
Optional image: `launch-kit/scoreboard-graphic.png`
Live site: https://speedysebas.github.io/superhuman-frontier/
Repo: https://github.com/SpeedySebas/superhuman-frontier

---

## Title Options

1. **19 Fallen, 27 Still Human: Mapping Where Fair Self-Play RL Still Loses to Top Humans (Dec 2026)**
2. **Ataraxos, Average Joe, The Rogue AI, Pokémon Showdown Bots, and the 27 Tasks Humans Still Win**

---

## Post Body (Ready to Paste)

2026 had a really interesting wave of RL wins outside the usual big-lab suspects: Ataraxos beating Stratego #1 Pim Niemeijer 15-4-1 (*Nature* Sept/Oct 2026, Nov 2025 preprint `arXiv:2511.07312`), Average Joe climbing to #1 on the Generals.io public 1v1 ladder with JAX self-play PPO (`arXiv:2606.23348`), The Rogue AI going 92-5 (94.8%) on ladder and 307-31 (90.8%) against the top two players on Cyberpunk TCG's static 150-card launch set (`choombattler.com`), and hobbyist self-play RL + search bots topping all three major Pokémon Showdown ladders between Aug and Nov 2026 (Jaxcalibur, xTimeCrystalBot, Nessie123, mikumiku37, Pokerus).

I built a public scoreboard ([live site](https://speedysebas.github.io/superhuman-frontier/), [GitHub repo](https://github.com/SpeedySebas/superhuman-frontier)) mapping the exact line between the 19 categories where autonomous bots reliably beat (strictly exceed) the single best human on Earth and the 27 categories where top humans still win (v1.1, Dec 19, 2026).

Two design choices in `METHODOLOGY.md` might be useful for RL folks:

1. Tier 3 statistical ladder proof (>95%). You don't need to organize a formal championship broadcast to mark a category fallen if you have overwhelming >95% statistical proof—like sustained #1 public ladder dominance under full runtime autonomy and legal game information rules (no maphacking or RAM reading; legal visible-state APIs allowed in symbolic games, raw pixels/audio where scene reading is the core skill, zero artificial APM caps)—which is how Average Joe, The Rogue AI, and the Pokémon Showdown bots qualified.
2. Carve-outs linking solved neighbors so narrow wins don't steal credit for harder generalization walls:
   - Average Joe (Generals.io procedural grids) moved Fallen #7, leaving Unsolved #13 (Adapting Fast to Unseen Human Levels like Trackmania COTD, where Linesight still needs per-track offline RL).
   - The Rogue AI (static 150-card launch set) moved Fallen #6 and Pokémon Showdown bots moved Fallen #19 (noting curated VGC pastes and unablated Pokerus teambuilding), putting Unsolved #12 (Large-Pool, Multi-Expansion Text-Driven Card Games like MTG and Yu-Gi-Oh!) on high watch—covering every multi-expansion rolling pool with open deckbuilding.
   - OpenAI Five (17-hero Dota 2, 2-0 vs. OG corroborated by 7,215-42 / 99.4% public Arena play) moved Fallen #8, leaving Unsolved #14 (Full-Roster PC 5v5 MOBAs vs. practiced championship teams) on high watch after JueWu's 3-1 mobile pickup win.
   - Go-Explore (`arXiv:2004.12919`) and LBC (`arXiv:2305.05239`, 24 human world records—distinct from Agent57's standard single-tester baseline) moved Fallen #10, leaving Unsolved #2 (Permadeath Dungeon Survival Streaks in DCSS, Shattered Pixel Dungeon 9-challenge, NetHack).
   - Hanabi piKL3 still loses to expert human-human pairings (19.29 vs. 23.14, `arXiv:2210.05125`), keeping Unsolved #10 (Silent Co-Op With Random Human Experts) open.

If you're looking for RL/search problems that aren't beaten yet, #12 (multi-expansion text-driven TCGs), #13 (Trackmania COTD 15-minute live discovery and blind Mario Maker 2 levels), #2 (DCSS survival streaks beyond `qw`'s 15% speedrun), and #1 (Factorio Space Age / Shapez 2) look like the cleanest open targets right now.

If I missed a verified bot or got a carve-out wrong, click "claim knockout" on any row or open a PR on `data/categories.yaml`.
