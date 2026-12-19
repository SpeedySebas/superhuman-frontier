# Superhuman AI Frontier

**19 Fallen, 27 Still Human.** A scoreboard tracking where autonomous AI beats the best human on Earth, and where top humans still win (snapshot: Dec 19, 2026).

[![Validate & Build](https://github.com/SpeedySebas/superhuman-frontier/actions/workflows/ci.yml/badge.svg)](https://github.com/SpeedySebas/superhuman-frontier/actions/workflows/ci.yml)

- Live scoreboard: [https://speedysebas.github.io/superhuman-frontier/](https://speedysebas.github.io/superhuman-frontier/)
- How we judge it: [`METHODOLOGY.md`](METHODOLOGY.md)
- Audit notes: [`CHANGELOG.md`](CHANGELOG.md)
- Think we got one wrong?: [`CONTRIBUTING.md`](CONTRIBUTING.md)

## What This Actually Is

Most AI comparisons fall into one of two traps: either someone claims AI beat humans because a model beat average crowdworkers on a demo, or someone refuses to check anything off unless there was a televised world championship match.

This repo keeps one YAML file ([`data/categories.yaml`](data/categories.yaml)) tracking 46 specific categories across games, sound and media forensics, writing, music, and art, and scientific discovery:

1. **19 fallen categories.** Tasks where an autonomous bot reliably beats (strictly exceeds) the single best human on Earth under fair rules, backed up by a championship win, a mathematical solve, or overwhelming ladder/study stats.
2. **27 still-human categories.** The remaining games, perceptual tasks, creative arenas, and scientific discovery frontiers where the best humans still come out ahead, along with the exact closest challenger and why narrow wins next door don't count.

## Closest Near-Misses Right Now

Two of the 27 still-human categories look close to falling next:

1. **#12 Large-Pool, Multi-Expansion Text-Driven Card Games (Magic: The Gathering, Yu-Gi-Oh!).** *The Rogue AI* already swept Cyberpunk TCG's static 150-card launch set (Fallen #6), and hobbyist self-play RL + search bots topped all three major Pokémon Showdown ladders (Fallen #19), proving self-play RL handles fixed-ruleset games with hidden info and RNG. Handling rolling multi-expansion pools with open deckbuilding and prose-driven rule overrides in MTG or Yu-Gi-Oh! is the last wall.
2. **#14 Full-Roster PC 5v5 MOBAs (Dota 2, League of Legends).** *JueWu* won 3-1 in mobile *Honor of Kings* against mixed pickup pros (not a practiced championship squad), and *OpenAI Five* beat OG 2-0 in 17-hero Dota 2 (Fallen #8, corroborated by a 99.4% Arena record). Full-roster PC championship drafts against practiced pro teams are still unbeaten.

## What's in the Repo

```text
data/
  categories.yaml         # all 46 categories (19 fallen, 27 still human)
  schema.json             # json schema that keeps the yaml clean
scripts/
  validate.mjs            # checks schema, counts, unique ids, cross-links, and urls
  generate-graphics.mjs   # builds public/og-image.png and launch-kit/scoreboard-graphic.png
src/                      # static astro site generated straight from data/categories.yaml
launch-kit/               # ready-to-paste drafts and scoreboard graphic (nothing auto-posted)
.github/
  ISSUE_TEMPLATE/         # issue forms for knockouts, closer bots, disputes, and new categories
  workflows/              # ci check + github pages deploy
```

## Run It Locally

```bash
npm ci
npm run validate
npm run build
npm run preview
```

## Prove Us Wrong

If you think an AI already beat the best human in one of the 27 open categories, have a closer bot to log, or want to call foul on one of the 19 fallen ones, [open an issue](https://github.com/SpeedySebas/superhuman-frontier/issues/new/choose) or read [`CONTRIBUTING.md`](CONTRIBUTING.md).
