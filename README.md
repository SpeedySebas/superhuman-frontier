# Superhuman AI Frontier

> **18 Fallen · 26 Still Human** — An adversarial living scoreboard mapping the exact boundary of superhuman AI as of **December 17, 2026**.

[![Validate & Build](https://github.com/SpeedySebas/superhuman-frontier/actions/workflows/ci.yml/badge.svg)](https://github.com/SpeedySebas/superhuman-frontier/actions/workflows/ci.yml)

**Live Scoreboard:** [https://speedysebas.github.io/superhuman-frontier/](https://speedysebas.github.io/superhuman-frontier/)
**Methodology:** [`METHODOLOGY.md`](METHODOLOGY.md) · **Audit Log:** [`CHANGELOG.md`](CHANGELOG.md) · **Prove Us Wrong:** [`CONTRIBUTING.md`](CONTRIBUTING.md)

---

## What This Is

Think *Papers With Code* meets *AreWeSuperhumanYet*. Rather than tracking average-human benchmarks or vague capability claims, this repository maintains a single canonical dataset ([`data/categories.yaml`](data/categories.yaml)) tracking:

1. **18 Checked-Off / Fallen Categories:** Domains where an autonomous system reliably equals or exceeds the **best human on Earth**, verified under one of three strict proof tiers (**Direct Head-to-Head Championship**, **Mathematical / Game-Theoretic Proof**, or **>95% Statistical Extrapolation**).
2. **26 Unsolved Frontiers:** The remaining competitive game, perceptual/forensic, and subjective/creative arenas where no fair autonomous agent has crossed the world-#1 bar—complete with **In-Scope Flagships**, **Explicit Carve-Outs**, **Closest Challengers**, and **Core Bottlenecks**.

## High-Threat Watchlist (Closest Near-Misses)
- **#12 — Large-Pool, Continuously Expanding, Text-Driven Combinatorial Card Games (1,000+ Cards):** *The Rogue AI* swept Cyberpunk TCG's 150-card launch set (Fallen #6), proving RL dominance on small pools—multi-expansion churn in MTG/Yu-Gi-Oh! remains the final wall.
- **#14 — Unrestricted Full-Roster PC 5v5 MOBAs (vs. Championship Squads):** *JueWu* won 3–1 in mobile *Honor of Kings* against pickup pros, while *OpenAI Five* conquered 17-hero Dota 2 (Fallen #8). Full-roster PC championship drafts remain undefeated.

## Repository Structure

```text
data/
  categories.yaml         # Single source of truth (44 categories: 18 fallen + 26 unsolved)
  schema.json             # JSON Schema (Draft 2020-12)
scripts/
  validate.mjs            # Validates schema, counts, unique IDs/slugs, cross-links & citations
  generate-graphics.mjs   # Generates og-image.png and launch-kit/scoreboard-graphic.png
src/                      # Static Astro scoreboard site generated directly from data/categories.yaml
launch-kit/               # Ready-to-post launch drafts and social scoreboard graphic
.github/
  ISSUE_TEMPLATE/         # Structured YAML forms for knockouts, challengers, disputes, proposals
  workflows/              # CI validation + automated GitHub Pages deployment
```

## Run Locally

```bash
npm ci
npm run validate
npm run build
npm run preview
```

## Prove Us Wrong

Have a verified counterexample, a closer challenger, or a dispute over a Tier 3 extrapolation or carve-out? [Open an Issue](https://github.com/SpeedySebas/superhuman-frontier/issues/new/choose) or read [`CONTRIBUTING.md`](CONTRIBUTING.md).
