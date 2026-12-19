# Reddit Draft - r/LocalLLaMA

Target: `r/LocalLLaMA`
Optional image: `launch-kit/scoreboard-graphic.png`
Live site: https://speedysebas.github.io/superhuman-frontier/
Repo: https://github.com/SpeedySebas/superhuman-frontier

---

## Title Options

1. **We mapped the 27 games & tasks where AI still loses to top humans, and several look wide open for indie LLM/tool agents**
2. **19 Fallen, 27 Still Human: A Scoreboard of Where AI Actually Beats #1 Humans (and the Best Targets Left for Solo Builders)**

---

## Post Body (Ready to Paste)

If you're looking for agent projects that aren't already saturated benchmarks, I put together a public scoreboard mapping where AI already beats the single best human on earth (19 fallen) and where top humans still win (27 still human) as of Dec 19, 2026:

Live tracker: https://speedysebas.github.io/superhuman-frontier/
Repo & YAML: https://github.com/SpeedySebas/superhuman-frontier

Two things jumped out for indie LLM and hybrid builders while pulling this together.

### 1. Focused agents knocked off a bunch of domains in 2026

You didn't need a massive AI lab to break several of the 2026 items:

- Darmok (UT Austin, `arXiv:2611.13557`) solved the 2026 *Times* Cryptic Crossword final nearly 3 minutes faster than 14-time champ Mark Goodliffe with zero errors, using constraint tightening and clean orchestration.
- The Rogue AI (`choombattler.com`) used self-play RL through the standard public API to sweep Cyberpunk TCG's 150-card launch set (90.8% win rate against the top two human players).
- Average Joe (`arXiv:2606.23348`) was a JAX self-play PPO bot that climbed to #1 on Generals.io (81.5% across 1,000 public ladder games).
- Hobbyist Pokémon Showdown bots (Jaxcalibur / xTimeCrystalBot in Gen 9 Randbats, Nessie123 / mikumiku37 in VGC Reg M-C, Pokerus in Gen 9 OU) topped all three major ladders between Aug and Nov 2026 under fair game rules.

### 2. Which open targets (#1 to #27) look most beatable by indie LLM/tool setups?

Unlike full-roster 5v5 PC MOBAs (#14), a lot of the open categories don't need an OpenAI-sized GPU cluster. They're bottlenecked on long-horizon planning, state tracking, or multimodal reasoning:

- #1 Open-World Factory Logistics (Shapez 2, Satisfactory, Factorio Space Age). Small closed-grid Opus Magnum fell to OpusSolver and OpenTTD routing fell to OR bots, yet open-world recursive factories are still wide open. A 9-agent setup took ~242h to finish Factorio Space Age vs. the 6h 39m human record. Shapez 2 looks especially ripe for structured code/layout-synthesis loops.
- #2 Permadeath Dungeon Survival Streaks (Shattered Pixel Dungeon 9-challenge, NetHack, DCSS). Fast scripts like `qw` clear DCSS in 10:50 real time with ~15% win rates, while top humans chain 110-win streaks. Long-horizon risk and inventory planning with LLM/search hybrids hasn't been cracked.
- #3 Grand Strategy & Monster Wargames (War in the East 2, Civilization vs. elite humans, Dominions 6). Vox Deorum (`arXiv:2512.18564`) got a hybrid LLM agent playing Civ V against boosted built-in AI, but nobody has proven world-#1 wins against top human players yet.
- #5 Uninstructed Puzzlehunts (PuzzleWorld, EnigmaEval, Puzzled Pint). Rule-bound cryptics fell to Darmok, while open puzzlehunts sit at 18% AI vs. 44.4% human on ICLR 2026 PuzzleWorld (`arXiv:2506.06211`).
- #8 3D Detective Games & Escape Rooms (Shadows of Doubt, PuzzleMixEscape). Vision models still only clear 9.1% vs. 100% human on hard 3D escape rooms (`arXiv:2612.00725`).
- #27 Autonomous Scientific Conjecturing & Unifying Theory (new `Scientific Discovery` group). Anthropic's Claude Conjectures (Dec 17, 2026) generated ~2.3M raw genomics leads, but still relied on human biologists to filter them down to 270 conjectures.

We also accept Tier 3 statistical proof (>95% odds from ranked ladder dominance or controlled studies) right in `METHODOLOGY.md`. So if you build an open-source agent that hits #1 on a real ranked ladder without breaking information rules (no maphacking or reading hidden state from RAM/packets), you don't need a PR agency to stage a title match. Open a PR on `data/categories.yaml` and claim the world first.
