# Review Notes & Citation Audit (v1.1)

Zero URLs, paper IDs, benchmark numbers, or social handles were invented. Only the unique citation URLs inside `data/categories.yaml` are checked automatically by `node scripts/validate.mjs --check-links` (website routes, GitHub issue links, and external submission URLs inside `launch-kit/` are not fetched by `validate.mjs`).

Quick checklist before posting anything:

## 1. Unique Citation URLs in `data/categories.yaml` (checked via `npm run validate:links`)
Run `npm run validate:links` after any edit to confirm HTTP 200 on every unique citation URL inside `data/categories.yaml`:
- `https://arxiv.org/abs/2511.07312` (Ataraxos, Stratego — Nov 2025 preprint; *Nature*, Sept/Oct 2026)
- `https://arxiv.org/abs/2206.15378` (DeepNash, Stratego)
- `https://arxiv.org/abs/1701.01724` (DeepStack, Poker)
- `https://arxiv.org/abs/1705.02955` (Libratus, Poker)
- `https://challenge.nukk.ai` (NooK, Bridge — 800 deals, 67/80 duplicate sets)
- `https://choombattler.com` (The Rogue AI, ChoomBattler Cyberpunk TCG — **caveat:** links simulator homepage only, not an archived paper or replay log)
- `https://arxiv.org/abs/2606.23348` (Average Joe, Generals.io)
- `https://arxiv.org/abs/1912.06680` (OpenAI Five, Dota 2 — 7,215-42 / 99.4% Arena + 2-0 OG)
- `https://arxiv.org/abs/2004.12919` (Go-Explore, Montezuma's Revenge & Pitfall! world records)
- `https://arxiv.org/abs/2305.05239` (LBC, 24 Atari human world records)
- `https://arxiv.org/abs/2003.13350` (Agent57, standard single-tester Atari 57 baseline — NOT world records)
- `https://arxiv.org/abs/2611.13557` (Darmok, Times Cryptic Championship — 6m 52s vs. Liam Hughes 10m 05s)
- `https://arxiv.org/abs/2506.04824` (Cryptic Crossword Clue Solving)
- `https://github.com/gtw123/OpusSolver` (OpusSolver, 2024)
- `https://arxiv.org/abs/2307.05845` (PIGEON, GeoGuessr, 2023)
- `https://arxiv.org/abs/2508.13223` (MIRAGE / MIRAGE-R1, Clean AI Stills)
- `https://arxiv.org/abs/2511.00181` (AIFo, Image Forensics — 97.05% on 6,000 images)
- `https://arxiv.org/abs/2212.09058` (BEATs, ESC-50 — 98.1% Top-1, 5-fold CV)
- `https://github.com/karolpiczak/ESC-50` (ESC-50 Sound Dataset — 81.3% crowd human baseline)
- `https://arxiv.org/abs/2606.16475` (June 2026 Text Persuasion Study)
- `https://www.smogon.com/forums/threads/jaxcalibur-a-gen-9-randbats-bot-that-reached-1-on-the-ladder.3787537/` (Jaxcalibur, Gen 9 Randbats #1)
- `https://pokemonshowdown.com/users/xtimecrystalbot` (xTimeCrystalBot Ladder Profile)
- `https://www.smogon.com/forums/threads/nessie123-an-ots-vgc-bot-that-topped-the-reg-m-c-bo3-ladder.3789213/` (Nessie123, VGC Reg M-C Bo3 OTS #1)
- `https://www.smogon.com/forums/threads/mikumiku37-a-self-play-vgc-bot-reached-1-on-the-vgc-reg-m-c-ladder.3789199/` (mikumiku37, VGC Reg M-C Bo1 #1)
- `https://www.smogon.com/forums/threads/pokerus-selfplay-teambuilder-bot-reached-1-on-gen9-ou-ladder.3790884/` (Pokerus, Gen 9 OU #1)
- `https://arxiv.org/abs/2512.18564` (Vox Deorum, Civ V)
- `https://arxiv.org/abs/2607.08233` (ZendoWorld)
- `https://arxiv.org/abs/2506.06211` (PuzzleWorld)
- `https://arxiv.org/abs/2502.08859` (EnigmaEval — no numeric % human baseline published)
- `https://arxiv.org/abs/2612.00725` (PuzzleMixEscape — 94 levels, 100% human clear rate)
- `https://arxiv.org/abs/2210.05492` (Meta CICERO, Diplomacy)
- `https://arxiv.org/abs/2210.05125` (piKL3, Hanabi)
- `https://arxiv.org/abs/2603.14658` (CharadesDF — 95 tested video detectors avg 53.7% vs. 78.4% human)
- `https://arxiv.org/abs/2503.02857` (Deepfake-Eval-2024)
- `https://www.anthropic.com/conjectures` (Anthropic Claude Conjectures, Dec 17, 2026)

## 2. Verified Authors & Institutions for `launch-kit/x-thread.md` Post 5
Cross-checked via arXiv search on 2026-12-19:
- **Ataraxos** (`arXiv:2511.07312`, Nov 2025 preprint; *Nature*, Sept/Oct 2026): Samuel Sokota (CMU), Eugene Vinitsky (NYU), Hengyuan Hu (Stanford), Zhiyuan Fan (MIT), J. Zico Kolter (CMU), Gabriele Farina (MIT / formerly CMU).
- **Average Joe / Generals.io** (`arXiv:2606.23348`): Matej Straka (Charles University), Viliam Lisý (Czech Technical University in Prague), Martin Schmid (Charles University & EquiLibre Technologies).
- **Darmok** (`arXiv:2611.13557`): Siddhartha (Sid) Chatterjee (University of Texas at Austin).

## 3. Known Caveats & Unlinked References (Intentional Omissions)
- **Removed from 2026 Wave:** `fallen-14` (`OpusSolver`, 2024) had no 2026 milestone; `fallen-15` (`PIGEON`, 2023) had `GTPred` (`arXiv:2601.13207`) demoted to context-only (0.8526 geo / 0.8762 time on TimeGuessr Explained without a world-#1 human comparison).
- **Thin/unlinked claims kept scoped:** `The Rogue AI` links the ChoomBattler homepage only (no archived replay log; ambiguous `>97% overall boss record` removed, keeping `92-5` / `94.8%` ladder and `307-31` / `90.8%` H2H). `fallen-11` relies primarily on Watson (`Jeopardy!`, 2011) with no linked 2025 Fibbage/Balderdash world-champion benchmark paper. `fallen-14` treats community OpenTTD bots (`AAAHogEx`) as adjacent context without formal championship stats.
- **Preprint vs. journal date:** `Ataraxos` (`arXiv:2511.07312`) is a Nov 2025 preprint published in *Nature* Sept/Oct 2026.
- **Nature publisher pages not auto-checked (paywall/bot-gating):** GT Sophy (2022), Swift (2023), Ataraxos (2026).
- **Historical / unlinked recent systems:** Chinook (1994/2007), Deep Blue (1997), AlphaGo (2016), AlphaZero (2017), Cepheus (2015), Pluribus (2019), IBM Watson (2011), Dr.Fill (2021), Quackle/Maven, Morpion Solitaire (Rosin's MCTS), Factorio Space Age 9-agent ~242h run vs. 6h 39m 53s Any% record (jogaproger), DCSS `qw` 10:50 (~15% win rate), JueWu (Honor of Kings 3-1), MCJev, CyberMonday, TavernAgent, Project EVE / EVE Frontier, Sony Ace, Shamshot, The Sound, Odd Echo, TAU, AUDITA, YearGuessr, Auctimate, Qwen3.8 Omni Flash MMAU score, CMU Feb 2026 Udio/Suno study.
- **Title check:** `THAT THAT GAME` (`thatthatgame.com`) confirmed as a real daily word/comedy game.

## 4. X / Twitter handles
All creator handles in Post 5 of `launch-kit/x-thread.md` are marked `[VERIFY HANDLE]` so you can confirm or strip them before posting.
