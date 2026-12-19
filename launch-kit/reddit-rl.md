# Reddit Draft - r/reinforcementlearning

Target: `r/reinforcementlearning`
Optional image: `launch-kit/scoreboard-graphic.png`
Live site: https://speedysebas.github.io/superhuman-frontier/
Repo: https://github.com/SpeedySebas/superhuman-frontier

---

## Title Options

1. **19 Fallen, 27 Still Human: Mapping Where Fair Self-Play RL Still Loses to Top Humans (Dec 2026)**
2. **Ataraxos, Average Joe, The Rogue AI, Pokémon Showdown Bots, and the 27 Tasks Where World-#1 Humans Still Beat RL**

---

## Post Body (Ready to Paste)

2026 had a really interesting wave of RL wins outside the usual big-lab suspects: Ataraxos beating Stratego #1 Pim Niemeijer 15-4-1 (*Nature* 2026, `arXiv:2511.07312`), Average Joe climbing to #1 on the Generals.io public 1v1 ladder with JAX self-play PPO (`arXiv:2606.23348`), The Rogue AI putting up >97% boss win rate (and 307-31 against the top two players) on Cyberpunk TCG's 150-card launch set (`choombattler.com`), and hobbyist self-play RL + search bots topping all three major Pokémon Showdown ladders between Aug and Nov 2026 (Jaxcalibur peaking at 2557 Elo / 95.3% GXE in Gen 9 Randbats followed by xTimeCrystalBot; Nessie123 and mikumiku37 at 1857 Elo / 81.2% GXE in VGC Reg M-C; Pokerus at #1 in Gen 9 OU with an autonomous self-play teambuilder).

I built a public scoreboard ([live site](https://speedysebas.github.io/superhuman-frontier/), [GitHub repo](https://github.com/SpeedySebas/superhuman-frontier)) mapping the exact line between the 19 categories where bots already beat the single best human on earth and the 27 categories where top humans still win.

Two design choices in `METHODOLOGY.md` might be useful for RL folks:

1. Tier 3 statistical ladder proof (>95%). You don't need to organize a formal championship broadcast to mark a category fallen if you have overwhelming >95% statistical proof, like sustained #1 public ladder dominance under legal game information rules (no maphacking or RAM reading), which is how Average Joe, The Rogue AI, and the Pokémon Showdown bots qualified.
2. Carve-outs linking solved neighbors so narrow wins don't steal credit for harder generalization walls:
   - Average Joe (Generals.io procedural grids) moved Fallen #7, leaving Unsolved #13 (Adapting Fast to Unseen Human Levels like Trackmania COTD, where Linesight still needs per-track offline RL).
   - The Rogue AI (150-card launch set) moved Fallen #6 and Pokémon Showdown self-play RL + search bots moved Fallen #19 (noting VGC curated pastes and Pokerus's unablated teambuilding split), putting Unsolved #12 (Huge 1,000+ Card Expanding TCGs like MTG and Yu-Gi-Oh!) on high watch.
   - OpenAI Five (17-hero Dota 2) moved Fallen #8, leaving Unsolved #14 (Full-Roster PC 5v5 MOBAs vs. championship teams) on high watch after JueWu's 3-1 mobile pickup win.
   - Agent57 (Atari 57) moved Fallen #10, leaving Unsolved #2 (Permadeath Dungeon Survival Streaks in DCSS, Shattered Pixel Dungeon 9-challenge, NetHack).
   - Hanabi piKL3 still loses to expert human-human pairings (19.29 vs. 23.14, `arXiv:2210.05125`), keeping Unsolved #10 (Silent Co-Op With Random Human Experts) open.

If you're looking for RL/search problems that aren't beaten yet, #12 (1,000+ card expanding TCGs), #13 (Trackmania COTD 15-minute live discovery and blind Mario Maker 2 levels), #2 (DCSS survival streaks beyond `qw`'s 15% speedrun), and #1 (Factorio Space Age / Shapez 2) look like the cleanest open targets right now.

If we missed a verified bot or got a carve-out wrong, click "claim knockout" on any row or open a PR on `data/categories.yaml`.
