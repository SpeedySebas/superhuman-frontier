# Reddit Draft — r/reinforcementlearning

**Target Venue:** `r/reinforcementlearning`
**Attach / Link:** `launch-kit/scoreboard-graphic.png`
**Live Site:** https://speedysebas.github.io/superhuman-frontier/
**Repo:** https://github.com/SpeedySebas/superhuman-frontier

---

## Title Options
1. **18 Fallen, 26 Unsolved: Mapping the RL & Search Superhuman Boundary (incl. Ataraxos, Average Joe, The Rogue AI)**
2. **Where Does Fair Self-Play RL Still Lose to World-#1 Humans? A 44-Category Frontier Tracker**

---

## Post Body (Ready to Paste)

In 2026 we saw a surprising wave of RL breakthroughs outside classic labs: **Ataraxos** beating Stratego #1 Pim Niemeijer 15–4–1 (*Nature* 2026, `arXiv:2511.07312`), **Average Joe** reaching #1 on the Generals.io public 1v1 ladder via JAX self-play PPO (`arXiv:2606.23348`), and **The Rogue AI** reaching >97% boss win rate (and 307–31 vs. the top two players) on Cyberpunk TCG's 150-card launch set (`choombattler.com`).

We built the **Superhuman AI Frontier** scoreboard ([live site](https://speedysebas.github.io/superhuman-frontier/) · [GitHub repo](https://github.com/SpeedySebas/superhuman-frontier)) to track the **exact boundary** between domains conquered by autonomous agents (**18 Fallen**) and domains where world-#1 human play still holds (**26 Unsolved**).

### Why RL researchers might care about the epistemic rules
1. **Explicit Tier 3 Statistical Extrapolation (`METHODOLOGY.md`):** You don't have to arrange a formal televised match against a world champion if you have overwhelming >95% statistical proof—e.g., sustained #1 public ladder dominance under human observation and action-rate constraints (exactly how *Average Joe* and *The Rogue AI* qualified).
2. **Anti-Loophole Carve-Outs:** Every Unsolved category explicitly links out-of-scope adjacent wins so nobody confuses a narrow benchmark win with the harder generalization wall:
   - *Average Joe* (Generals.io procedural grids) → **Fallen #7**, leaving **Unsolved #13** (*Few-Shot Real-Time Adaptation to Human OOD Levels*, e.g. Trackmania COTD where *Linesight* still needs per-map offline RL).
   - *The Rogue AI* (150-card launch set) → **Fallen #6**, elevating **Unsolved #12** (*Large-Pool 1,000+ Card Expanding TCGs* like MTG/Yu-Gi-Oh!) to **High Threat**.
   - *OpenAI Five* (17-hero Dota 2) → **Fallen #8**, while **Unsolved #14** (*Full-Roster PC 5v5 MOBAs vs. Championship Squads*) remains **High Threat** after *JueWu*'s 3–1 mobile pickup win.
   - *Agent57* (Atari 57) → **Fallen #10**, leaving **Unsolved #2** (*Spatial Procedural Permadeath Exploration* — e.g. *DCSS* survival streaks, *Shattered Pixel Dungeon* 9-challenge, *NetHack*).
   - *piKL3* on Hanabi still falls behind expert human-human pairings (19.29 vs. 23.14, `arXiv:2210.05125`) → **Unsolved #10** (*Non-Verbal Ad-Hoc Human Cooperation*).

### Most attackable Unsolved RL / hybrid targets right now
- **#12 Large-Pool Combinatorial Card Games** (scaling self-play + prose-rule parsing beyond 150 cards)
- **#13 Few-Shot OOD Real-Time Adaptation** (Trackmania COTD 15-minute live discovery; blind Mario Maker 2 levels)
- **#2 Permadeath Survival Win-Rate** (moving past *DCSS* `qw` 15% speedruns to consistent high-challenge streaks)
- **#1 Open-World Logistics** (*Shapez 2* / *Factorio Space Age*) and **#3 Slow-Sim Wargames** (*War in the East 2*)

If we missed a verified superhuman RL agent or got a carve-out wrong, hit **"Challenge This Verdict"** on any card to pre-fill a GitHub Issue or open a PR on `data/categories.yaml`.
