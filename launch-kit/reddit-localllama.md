# Reddit Draft — r/LocalLLaMA

**Target Venue:** `r/LocalLLaMA`
**Attach / Link:** `launch-kit/scoreboard-graphic.png` (optional image post or embedded in text)
**Live Site:** https://speedysebas.github.io/superhuman-frontier/
**Repo:** https://github.com/SpeedySebas/superhuman-frontier

---

## Title Options
1. **We mapped the 26 games & domains where AI still loses to top humans — and several are wide open for indie LLM/tool-use agents**
2. **18 Fallen, 26 Still Human: A "Prove Us Wrong" scoreboard of superhuman AI frontiers (with the most attackable open targets for builders)**

---

## Post Body (Ready to Paste)

If you're looking for high-leverage agent projects that aren't already saturated benchmarks, we just published the **Superhuman AI Frontier** scoreboard ([live tracker](https://speedysebas.github.io/superhuman-frontier/) · [GitHub repo](https://github.com/SpeedySebas/superhuman-frontier)): **18 domains where machines beat the best human on Earth**, and **26 domains still held by humans** as of Dec 17, 2026.

Two big takeaways for indie LLM + hybrid agent builders:

### 1. Small/focused agents keep knocking off domains in 2026
Look at the 2026 breakthroughs that moved slices into the **Fallen** column:
- **Darmok** (UT Austin, `arXiv:2611.13557`): solved the 2026 *Times* Cryptic Crossword final nearly 3 minutes faster than 14-time champion Mark Goodliffe with zero errors—using constraint tightening and resilient orchestration rather than giant brute-force compute.
- **The Rogue AI** (`choombattler.com`): an autonomous self-play RL bot via public API conquered Cyberpunk TCG's 150-card launch set (90.8% win rate against the top two human players).
- **Average Joe** (`arXiv:2606.23348`): a JAX self-play PPO agent climbed to #1 on Generals.io (81.5% across 1,000 public ladder games).

### 2. Which Unsolved frontiers (#1–#26) look most attackable by indie LLM / hybrid devs?
Unlike unrestricted 5v5 PC MOBAs (`#14`), several unsolved domains don't require an OpenAI-sized RL cluster—they bottleneck on **agent architecture, spatial state tracking, or multimodal reasoning**:

- **#1 Open-World Macro Production & Logistics (*Shapez 2*, *Satisfactory*, *Factorio Space Age*):** Closed-grid *Opus Magnum* fell to `OpusSolver`, and *OpenTTD* routing fell to OR bots, yet open-world recursive factories are still wide open. A 9-agent harness took ~242h to finish *Factorio Space Age* vs. the 6h 39m human record—*Shapez 2* in particular looks ripe for structured CAD/code-synthesis LLM loops.
- **#2 Spatial Procedural Permadeath Survival (*Shattered Pixel Dungeon 9-challenge*, *NetHack*, *DCSS win-rate*):** Speedrun scripts like `qw` finish fast with ~15% win rates, while top humans chain 110-game win streaks. Long-horizon risk management + inventory state tracking via structured LLM/search hybrids hasn't been cracked.
- **#3 Slow-Simulation Grand Strategy (*War in the East 2*, *Civilization* vs. elite humans, *Dominions 6*):** *Vox Deorum* (`arXiv:2512.18564`) showed a hybrid LLM+MCP architecture can manage macro strategy in *Civ V* against enhanced AI, but nobody has proven world-#1 dominance against elite human multiplayer opponents yet.
- **#5 Uninstructed Lateral Puzzlehunts (*PuzzleWorld*, *EnigmaEval*, *Puzzled Pint*):** Rule-bound cryptics fell to *Darmok*, but open-ended puzzlehunts still sit at 18% AI vs. 44.4% human on ICLR 2026 *PuzzleWorld* (`arXiv:2506.06211`).
- **#8 Open-Ended 3D Detective Investigation (*Shadows of Doubt*, *PuzzleMixEscape*):** Frontier VLMs only manage 9.1% vs. 100% human on hard 3D escape rooms (`arXiv:2612.00725`).

We also explicitly define **Tier 3 Statistical Extrapolation (>95%)** in `METHODOLOGY.md`—meaning if you build an open-source agent that dominates a public ranked ladder or controlled tournament sample under fair rules (no RAM hooking / APM hacks), you don't need a PR agency to stage a championship match. Open a PR on `data/categories.yaml` and claim the world-first knockout.

Full list + methodology + RSS feed: https://speedysebas.github.io/superhuman-frontier/
