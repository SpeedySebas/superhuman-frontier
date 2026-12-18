# Review Notes & Citation Audit (`v1.0`)

Per the **No Fabricated Citations** rule, **zero URLs, paper IDs, benchmark numbers, or social handles were invented**. Every URL included in `data/categories.yaml`, the website, and `launch-kit/` was checked via HTTP GET and confirmed to return **HTTP 200** with matching title metadata.

Please glance at the items below before posting externally:

---

## 1. Verified HTTP-200 Primary URLs Included in Dataset (`27` Total)
All 27 URLs in `data/categories.yaml` passed `node scripts/validate.mjs --check-links`:
- `https://arxiv.org/abs/2511.07312` — *Scalable Decision Making for Games of Imperfect Information* (Ataraxos, Stratego)
- `https://arxiv.org/abs/2206.15378` — *Mastering the Game of Stratego with Model-Free Multiagent RL* (DeepNash)
- `https://arxiv.org/abs/1701.01724` — *DeepStack: Expert-Level AI in No-Limit Poker*
- `https://arxiv.org/abs/1705.02955` — *Safe and Nested Subgame Solving for Imperfect-Information Games* (Libratus)
- `https://challenge.nukk.ai` — *The Nukkai Challenge* (NooK Bridge)
- `https://choombattler.com` — *ChoomBattler Cyberpunk TCG Simulator* (The Rogue AI)
- `https://arxiv.org/abs/2606.23348` — *Superhuman AI for Generals.io Using Self-Play RL* (Average Joe)
- `https://arxiv.org/abs/1912.06680` — *Dota 2 with Large Scale Deep RL* (OpenAI Five)
- `https://arxiv.org/abs/2003.13350` — *Agent57: Outperforming the Atari Human Benchmark*
- `https://arxiv.org/abs/2611.13557` — *Darmok: Championship Cryptic Crossword Solving via Constraint Tightening and Resilient Orchestration*
- `https://arxiv.org/abs/2506.04824` — *A Reasoning-Based Approach to Cryptic Crossword Clue Solving*
- `https://github.com/gtw123/OpusSolver` — *OpusSolver*
- `https://arxiv.org/abs/2307.05845` — *PIGEON: Predicting Image Geolocations*
- `https://arxiv.org/abs/2601.13207` — *GTPred: Benchmarking MLLMs for Interpretable Geo-localization and Time-of-capture Prediction*
- `https://arxiv.org/abs/2508.13223` — *MIRAGE: Towards AI-Generated Image Detection in the Wild* (MIRAGE-R1)
- `https://arxiv.org/abs/2511.00181` — *From Evidence to Verdict: An Agent-Based Forensic Framework for AI-Generated Image Detection* (AIFo)
- `https://github.com/karolpiczak/ESC-50` — *ESC-50: Dataset for Environmental Sound Classification*
- `https://arxiv.org/abs/2606.16475` — *AI out-persuades expert humans in text-based dialogue*
- `https://arxiv.org/abs/2512.18564` — *Vox Deorum: A Hybrid LLM Architecture for 4X / Grand Strategy Game AI*
- `https://arxiv.org/abs/2607.08233` — *Playing ZendoWorld: Challenging AI Agents on Active Visual Concept Induction*
- `https://arxiv.org/abs/2506.06211` — *PuzzleWorld: A Benchmark for Multimodal, Open-Ended Reasoning in Puzzlehunts*
- `https://arxiv.org/abs/2502.08859` — *EnigmaEval: A Benchmark of Long Multimodal Reasoning Challenges*
- `https://arxiv.org/abs/2612.00725` — *PuzzleMixEscape: Let Multimodal Large Language Models Explore, Think, and Act*
- `https://arxiv.org/abs/2210.05492` — *Mastering the Game of No-Press Diplomacy via Human-Regularized RL and Planning* (CICERO)
- `https://arxiv.org/abs/2210.05125` — *Human-AI Coordination via Human-Regularized Search and Learning* (piKL)
- `https://arxiv.org/abs/2603.14658` — *Human-AI Ensembles Improve Deepfake Detection in Low-to-Medium Quality Videos* (CharadesDF)
- `https://arxiv.org/abs/2503.02857` — *Deepfake-Eval-2024: A Multi-Modal In-the-Wild Benchmark of Deepfakes Circulated in 2024*

---

## 2. Intentionally Omitted Links (Flagged for Optional Manual Linking)
The following references are documented faithfully from the canonical specification without external URLs because direct non-bot-gated HTTP-200 primary links were not verified in automated checks:
- **Nature DOIs / publisher URLs** for *GT Sophy* (2022), *Swift* (2023), and *Ataraxos* (Nature Sept/Oct 2026 — note that the Ataraxos preprint `arXiv:2511.07312` IS linked and verified HTTP 200; Nature returned an anti-bot `Client Challenge` page to automated `urllib`).
- **Classical milestones:** Chinook (`1994`/`2007`), Deep Blue (`1997`), AlphaGo (`2016`), AlphaZero (`2017`), Cepheus (`2015`), Pluribus (`2019`), IBM Watson (`2011`), Dr.Fill (`2021`), Quackle/Maven, Morpion Solitaire (Rosin's MCTS).
- **Recent / indie benchmarks & agents without attached URLs:**
  - *Factorio Space Age* 9-agent ~242h completion vs. 6h 39m human speedrun record
  - *DCSS `qw`* 10:50 realtime run (~15% win rate)
  - *JueWu* (*Honor of Kings* 3–1 mobile pickup win)
  - *MCJev* (Minecraft Block UHC), *CyberMonday* (Beat Saber), *TavernAgent* (Hearthstone Battlegrounds), *Project EVE* / *EVE Frontier*, *Sony Ace* (table tennis), *AAAHogEx* (OpenTTD)
  - *Shamshot*, *The Sound*, *Odd Echo*, *TAU*, *AUDITA*, *YearGuessr*, *Auctimate*, *Qwen3.8 Omni Flash* MMAU score, *CMU Feb 2026* Udio/Suno study.

---

## 3. X / Twitter Handles (`launch-kit/x-thread.md`)
All creator/author `@handles` in Post 5 of `launch-kit/x-thread.md` are marked `[VERIFY HANDLE]` so you can look up or drop them cleanly before posting.
