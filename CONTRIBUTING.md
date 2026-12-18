# Contributing — "Prove Us Wrong"

This repository is a living, adversarial scoreboard of the **Superhuman AI Frontier**. Every entry in [`data/categories.yaml`](data/categories.yaml) is meant to be stress-tested.

If you believe a category is misclassified, a new agent just crossed a threshold, or a slice was missed, open an Issue or submit a Pull Request.

---

## Ways to Contribute

### 1. Claim a Knockout (Move an Unsolved Category to Fallen)
Before submitting, verify your candidate against [`METHODOLOGY.md`](METHODOLOGY.md):
1. **World-#1 Bar:** Does the agent reliably equal or beat the *best human on Earth* (not average humans or a single lucky game)?
2. **Fair Rules:** Does it obey human observation/action-rate constraints (no memory hooking, packet sniffing, or superhuman APM loopholes)?
3. **Proof Tier:** Does it satisfy **Tier 1** (Direct Head-to-Head Championship), **Tier 2** (Mathematical / Game-Theoretic Proof), or **Tier 3** (High-Probability >95% Statistical Extrapolation)?
4. **In-Scope Check:** Does it match the category's **In-Scope Flagships** rather than falling into one of its **Explicit Carve-Outs**?

If it passes all four checks:
- Either open a **"Claim a Knockout"** issue using our GitHub Issue template, or
- Fork the repo, update `data/categories.yaml` (moving/updating the entry and adding a verified `citations` URL), update `CHANGELOG.md`, and run:

```bash
npm ci
npm run validate
npm run build
```

### 2. Submit a New Closest Challenger
Did a new system just score a strong near-miss on an Unsolved category (e.g., reaching 60% on PuzzleWorld or defeating a regional MTG champion on a restricted format)?
- Use the **"Submit a New Closest Challenger"** issue template or submit a PR updating `closest_challenger` in `data/categories.yaml`.

### 3. Dispute a Verdict or Carve-Out Loophole
Do you think a **Fallen** entry relied on an unfair loophole, overclaimed its scope, or failed Tier 3 statistical rigor? Or do you think an **Explicit Carve-Out** unfairly protects an Unsolved category?
- Open a **"Dispute a Verdict"** issue or PR proposing a `contested` flag or category split (similar to how *Small-Pool Fixed-Set TCGs* was split out from *Large-Pool Expanding TCGs*).

### 4. Propose a Missing Frontier Category
Notice a distinct domain of human competitive intelligence missing from the 44 canonical categories?
- Open a **"Propose a Missing Frontier Category"** issue specifying its scope, in-scope flagships, non-triviality against existing categories, and why current AI fails.

---

## Local Development & Validation

```bash
npm ci
npm run validate          # Validates JSON schema, 18/26 counts, and all cross-links
npm run validate:links    # Also checks HTTP 200 status on all citation URLs
npm run build             # Builds the Astro static site into dist/
npm run preview           # Previews the built site locally
```

Pull requests automatically run `.github/workflows/ci.yml`, which executes `scripts/validate.mjs` and builds the static site.
