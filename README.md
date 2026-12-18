# superhuman ai frontier

**18 fallen, 26 still human.** A plain-spoken scoreboard tracking where autonomous AI beats the best human on earth, and where top humans still win (snapshot: Dec 17, 2026).

[![Validate & Build](https://github.com/SpeedySebas/superhuman-frontier/actions/workflows/ci.yml/badge.svg)](https://github.com/SpeedySebas/superhuman-frontier/actions/workflows/ci.yml)

- Live scoreboard: [https://speedysebas.github.io/superhuman-frontier/](https://speedysebas.github.io/superhuman-frontier/)
- How we judge it: [`METHODOLOGY.md`](METHODOLOGY.md)
- Audit notes: [`CHANGELOG.md`](CHANGELOG.md)
- Think we got one wrong?: [`CONTRIBUTING.md`](CONTRIBUTING.md)

## what this actually is

Most AI comparisons fall into one of two traps: either someone claims AI beat humans because a model beat average crowdworkers on a demo, or someone refuses to check anything off unless there was a televised world championship match.

This repo keeps one YAML file ([`data/categories.yaml`](data/categories.yaml)) tracking 44 specific categories across games, sound and media forensics, and writing, music, and art:

1. **18 fallen categories.** Tasks where an autonomous bot reliably ties or beats the single best human on earth under fair rules, backed up by a championship win, a mathematical solve, or overwhelming ladder/study stats.
2. **26 still-human categories.** The remaining games, perceptual tasks, and creative arenas where the best humans still come out ahead, along with the exact closest challenger and why narrow wins next door don't count.

## closest near-misses right now

Two of the 26 still-human categories look close to falling next:

1. **#12 Huge Expanding Card Games (Magic: The Gathering, Yu-Gi-Oh!).** *The Rogue AI* already swept Cyberpunk TCG's 150-card launch set (Fallen #6), which proved self-play RL handles small fixed sets. Handling 1,000+ cards with weird rule-breaking text and constant expansions in MTG or Yu-Gi-Oh! is the last wall.
2. **#14 Full-Roster PC 5v5 MOBAs (Dota 2, League of Legends).** *JueWu* won 3-1 in mobile *Honor of Kings* against mixed pickup pros, and *OpenAI Five* beat OG in 17-hero Dota 2 (Fallen #8). Full-roster PC championship drafts against practiced pro teams are still unbeaten.

## what's in the repo

```text
data/
  categories.yaml         # all 44 categories (18 fallen, 26 still human)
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

## run it locally

```bash
npm ci
npm run validate
npm run build
npm run preview
```

## prove us wrong

If you think an AI already beat the best human in one of the 26 open categories, have a closer bot to log, or want to call foul on one of the 18 fallen ones, [open an issue](https://github.com/SpeedySebas/superhuman-frontier/issues/new/choose) or read [`CONTRIBUTING.md`](CONTRIBUTING.md).
