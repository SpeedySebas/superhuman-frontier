# Methodology & Epistemic Standard

**The Superhuman AI Frontier Tracker** maps the exact, falsifiable boundary between domains where autonomous machines reliably equal or exceed the **best human on Earth** (*Fallen*) and domains where humanity's peak performance remains unbeaten (*Unsolved*) as of **December 17, 2026**.

This tracker is explicitly adversarial. Every rule below exists to prevent two opposite failure modes:
1. **Hype inflation** — declaring a broad frontier "solved" because an AI beat average humans, solved a narrow sub-variant, or exploited a speed/memory-reading loophole.
2. **Goalpost moving** — refusing to check off a genuinely conquered category because no formal world championship match happened to be broadcast on television.

---

## 1. Strict Definition of "Superhuman"

### The Target Bar: World #1, Not Median Human
To move a category from **Unsolved** to **Fallen**, an autonomous system must reliably equal or exceed the **best human on Earth** in that domain—not average humans, not 99.9% of casual players, and not a single lucky upset against a top player.

### Any Autonomous Machine Counts
Large language models, reinforcement learning policies, Monte Carlo tree search, SAT/MILP/operations-research solvers, specialized vision/audio ensembles, and hybrid multi-agent architectures all qualify equally—**provided they operate under fair rules**:
- **No memory hooking or packet sniffing** in partial-observability or perceptual games (e.g., reading hidden opponent state out of engine RAM in *Return of the Obra Dinn* or *Gorilla Tag* disqualifies an entry).
- **No superhuman APM or throughput loopholes** where physical speed wasn't the intended skill of the category (e.g., brute-force micro-clicking or flooding an opponent in word-capped formal debate).

### Absolute Accuracy Does Not Matter
What matters is **human-relative dominance**, not arbitrary percentage thresholds:
- Even if top humans only achieve 60% accuracy on a noisy forensic or stochastic task, a machine that reliably beats the *best* humans qualifies.
- Conversely, 99% accuracy on a simplified or deterministic loophole does **not** cross off the wider frontier.

---

## 2. Three Valid Proof Tiers for Marking a Category "Fallen"

A category is marked **Fallen** when a fair autonomous system satisfies at least one of the following three proof tiers:

### Tier 1 — Direct Head-to-Head Championship Proof (`direct_h2h`)
The system defeated the reigning world #1 or world championship finalist field in a regulated, fair match over a statistically meaningful sample.
- *Examples:* **AlphaGo** vs. Lee Sedol and Ke Jie; **Ataraxos** defeating four-time Stratego world champion Pim Niemeijer (15–4–1); **Darmok** solving the 2026 *Times* Cryptic Crossword Championship final faster than 14-time champion Mark Goodliffe with zero errors; **NooK** beating eight Bridge world champions in fixed-bidding declarer play.

### Tier 2 — Mathematical / Game-Theoretic Proof (`mathematical_proof`)
The domain is formally weakly or strongly solved, or proven near-Nash optimal with mathematically bounded exploitability strictly below human error rates.
- *Examples:* **Chinook** weakly solving Checkers (2007); **Cepheus** essentially weakly solving Heads-Up Limit Hold'em (2015); exact/optimal solvers for deterministic grid puzzles and finite-dictionary tile games.

### Tier 3 — High-Probability Statistical Extrapolation (`statistical_extrapolation`)
No formal world-championship title match was staged, yet overwhelming quantitative evidence—such as sustained Elo/ladder dominance over top-ranked human competitors, large-sample controlled studies, or strict rollout equity error bounds—statistically proves with high probability (**>95%**) that the system is at least as strong as the world's best human.
- *Examples:* **Average Joe** finishing #1 on the Generals.io public 1v1 ladder (81.5% win rate across 1,000 games; 27–12 vs. #1 human, 172–58 vs. #2 human); **The Rogue AI** reaching #1 on ChoomBattler's Cyberpunk TCG launch set (90.8% vs. top 2 human players); **Quackle/Maven** in Scrabble; **eXtreme Gammon** rollout PR dominance in Backgammon; **ESC-50** audio classifiers; **MIRAGE-R1 / AIFo** on clean in-distribution static AI images.

---

## 3. The Anti-Loophole Rule: Explicit Flagships & Carve-Outs

Broad categories cannot hide behind vague labels, and narrow breakthroughs cannot claim credit for broader unsolved domains.

Every **Unsolved** category carries:
1. **In-Scope Flagships:** The concrete benchmarks, games, or real-world arenas that define what actually counts.
2. **Explicit Carve-Outs:** Adjacent solved slices, pointing directly to the corresponding **Fallen** category so readers immediately see why a famous milestone did *not* cross off the unsolved frontier.

For example:
- **Ataraxos** conquering Stratego crossed off *Closed-Grid Imperfect-Information 2-Player Board Games* (Fallen #3), but explicitly did **not** cross off *Open-Ended 3D Detective Investigation Under Partial Observability* (Unsolved #8).
- **The Rogue AI** conquering Cyberpunk TCG's 150-card launch set crossed off *Small-Pool, Fixed-Set Commercial TCGs (<200 Cards)* (Fallen #6), leaving *Large-Pool, Continuously Expanding, Text-Driven Combinatorial Card Games (1,000+ Cards)* (Unsolved #12) unsolved—though at **High Threat**.
- **Darmok** winning the *Times* Cryptic Championship crossed off *Standard & Rule-Bound Cryptic Crosswords* (Fallen #12), leaving *Uninstructed Lateral Puzzlehunts & Multimodal Wordplay* (Unsolved #5) unsolved.
- **Unconstrained Interactive Text Persuasion** (Fallen #18) fell in live chat, while *Static, Word-Capped Formal Debate & Rhetoric* (Unsolved #22) remains unsolved once throughput is equalized.

---

## 4. Promotion & Dispute Protocol

Categories move strictly through pull requests validated against `data/schema.json`:
- **Unsolved → Fallen:** Requires verifiable proof meeting Tier 1, Tier 2, or Tier 3 across the **in-scope flagships** without triggering any **explicit carve-out** or fair-play violation.
- **Fallen → Contested / Split:** If a community audit shows a category was prematurely marked Fallen (or actually contains a distinct harder sub-domain), a dispute splits the slice cleanly—checking off the solved sub-category and preserving the remaining frontier as Unsolved.
