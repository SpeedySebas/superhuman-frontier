# Review Notes & Citation Audit (v1.1)

Zero URLs, paper IDs, benchmark numbers, or social handles were invented. All 33 URLs in `data/categories.yaml`, the website, and `launch-kit/` were checked via HTTP GET and returned HTTP 200.

Quick checklist before posting anything:

## 1. All 33 Verified HTTP-200 URLs in `data/categories.yaml`
All 33 URLs passed `node scripts/validate.mjs --check-links`:
- `https://arxiv.org/abs/2511.07312` (Ataraxos, Stratego)
- `https://arxiv.org/abs/2206.15378` (DeepNash, Stratego)
- `https://arxiv.org/abs/1701.01724` (DeepStack, Poker)
- `https://arxiv.org/abs/1705.02955` (Libratus, Poker)
- `https://challenge.nukk.ai` (NooK, Bridge)
- `https://choombattler.com` (The Rogue AI, ChoomBattler Cyberpunk TCG)
- `https://arxiv.org/abs/2606.23348` (Average Joe, Generals.io)
- `https://arxiv.org/abs/1912.06680` (OpenAI Five, Dota 2)
- `https://arxiv.org/abs/2003.13350` (Agent57, Atari 57)
- `https://arxiv.org/abs/2611.13557` (Darmok, Cryptic Crosswords)
- `https://arxiv.org/abs/2506.04824` (Cryptic Crossword Clue Solving)
- `https://github.com/gtw123/OpusSolver` (OpusSolver)
- `https://arxiv.org/abs/2307.05845` (PIGEON, GeoGuessr)
- `https://arxiv.org/abs/2601.13207` (GTPred, Landmark Geo-Temporal)
- `https://arxiv.org/abs/2508.13223` (MIRAGE-R1, Clean AI Stills)
- `https://arxiv.org/abs/2511.00181` (AIFo, Image Forensics)
- `https://github.com/karolpiczak/ESC-50` (ESC-50 Sound Dataset)
- `https://arxiv.org/abs/2606.16475` (June 2026 Text Persuasion Study)
- `https://arxiv.org/abs/2512.18564` (Vox Deorum, Civ V)
- `https://arxiv.org/abs/2607.08233` (ZendoWorld)
- `https://arxiv.org/abs/2506.06211` (PuzzleWorld)
- `https://arxiv.org/abs/2502.08859` (EnigmaEval)
- `https://arxiv.org/abs/2612.00725` (PuzzleMixEscape)
- `https://arxiv.org/abs/2210.05492` (Meta CICERO, Diplomacy)
- `https://arxiv.org/abs/2210.05125` (piKL3, Hanabi)
- `https://arxiv.org/abs/2603.14658` (CharadesDF, Video Deepfakes)
- `https://arxiv.org/abs/2503.02857` (Deepfake-Eval-2024)
- `https://www.smogon.com/forums/threads/jaxcalibur-a-gen-9-randbats-bot-that-reached-1-on-the-ladder.3787537/` (Jaxcalibur, Gen 9 Randbats #1)
- `https://pokemonshowdown.com/users/xtimecrystalbot` (xTimeCrystalBot, Pokémon Showdown profile)
- `https://www.smogon.com/forums/threads/nessie123-an-ots-vgc-bot-that-topped-the-reg-m-c-bo3-ladder.3789213/` (Nessie123, OTS VGC Reg M-C Bo3 #1)
- `https://www.smogon.com/forums/threads/mikumiku37-a-self-play-vgc-bot-reached-1-on-the-vgc-reg-m-c-ladder.3789199/` (mikumiku37, VGC Reg M-C Bo1 #1)
- `https://www.smogon.com/forums/threads/pokerus-selfplay-teambuilder-bot-reached-1-on-gen9-ou-ladder.3790884/` (Pokerus, Gen 9 OU #1)
- `https://www.anthropic.com/conjectures` (Anthropic Claude Conjectures, Dec 17, 2026)

## 2. References intentionally left without URLs
These items come straight from the spec without attached links because direct non-bot-gated HTTP-200 URLs weren't verified automatically:
- Nature publisher pages for GT Sophy (2022), Swift (2023), and Ataraxos (Sept/Oct 2026, though the Ataraxos preprint `arXiv:2511.07312` IS linked and checked).
- Older milestones: Chinook (1994/2007), Deep Blue (1997), Iocaine Powder (1999 RPS footnote in Fallen #04), AlphaGo (2016), AlphaZero (2017), Cepheus (2015), Pluribus (2019), IBM Watson (2011), Dr.Fill (2021), Quackle/Maven, Morpion Solitaire (Rosin's MCTS).
- Unlinked recent systems: Factorio Space Age 9-agent ~242h run vs. 6h 39m human record, DCSS `qw` 10:50 (~15% win rate), JueWu (Honor of Kings 3-1), MCJev (Minecraft Block UHC), CyberMonday (Beat Saber), TavernAgent (Hearthstone Battlegrounds), Project EVE / EVE Frontier, Sony Ace (table tennis), AAAHogEx (OpenTTD), Shamshot, The Sound, Odd Echo, TAU, AUDITA, YearGuessr, Auctimate, Qwen3.8 Omni Flash MMAU score, CMU Feb 2026 Udio/Suno study.

## 3. X / Twitter handles
All creator handles in Post 5 of `launch-kit/x-thread.md` are marked `[VERIFY HANDLE]` so you can confirm or strip them before posting.
