# Prove Us Wrong

Everything on the scoreboard lives in [`data/categories.yaml`](data/categories.yaml), and the whole point of putting it in a repo is so people can poke holes in it. If we missed a bot, overrated a statistical claim, or drew a sloppy boundary between two categories, open an issue or send a PR.

## Four Ways to Jump In

### 1. Claim a Knockout (Move Something to Fallen)

Before opening an issue or PR, check [`METHODOLOGY.md`](METHODOLOGY.md) for the four basics:

1. Did the bot reliably tie or beat the single best human on earth, rather than average players or one lucky upset?
2. Did it respect the game's information rules (no reading hidden opponent cards, fog-of-war positions, or unseen state out of RAM or network packets)? No artificial APM or reaction-time cap applies.
3. Does the proof meet Tier 1 (head-to-head match), Tier 2 (math solve), or Tier 3 (>95% statistical ladder/study evidence)?
4. Does it actually match the category's real scope instead of falling into one of the carve-outs?

If yes, either use the **Claim a Knockout** issue form, or fork the repo, update `data/categories.yaml` (with real source URLs in `citations`), log it in `CHANGELOG.md`, and run `npm ci && npm run validate && npm run build`.

### 2. Log a Closer Challenger

Did a new bot just put up a big near-miss on an open category (say, jumping on PuzzleWorld or beating top players in an adjacent mode)? Use the **Submit a New Closest Challenger** issue form or send a PR updating `closest_challenger` in `data/categories.yaml`.

### 3. Dispute a Verdict or Carve-Out

Think one of the 19 **fallen** calls relied on a loophole, cherry-picked its stats, or overclaimed its scope? Or think a carve-out is unfairly protecting one of the 27 open categories? Open a **Dispute a Verdict** issue or propose splitting the category, like we did between small launch-set TCGs and 1,000+ card expanding TCGs.

### 4. Pitch a Missing Category

Notice a genuine arena of human skill that isn't covered by any of the 46 categories yet? Open a **Propose a Missing Category** issue with what counts, how top humans are measured, why it's different from what's already on the board, and where bots currently fail.

## Running Checks Locally

```bash
npm ci
npm run validate          # checks json schema, 19/27 counts, and cross-links
npm run validate:links    # also fetches every citation url to confirm http 200
npm run build             # builds the static astro site into dist/
npm run preview           # previews the built site locally
```

Every pull request automatically runs `.github/workflows/ci.yml`, which runs `scripts/validate.mjs` and builds the site.
