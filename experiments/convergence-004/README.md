# CONVERGENCE 004 — The Unreliable Witness

Status: executed finite synthetic computation; HELD for independent review. No real-world validation, authenticated witness, native donor execution or independent investigator claimed.

## Inheritance
[001](../convergence-001/README.md) supplied single-error relational correction. [002](../convergence-002/README.md) supplied temporal receipt distance. [003](../convergence-003/README.md) supplied causal adaptive selection. Here retain competing histories within a declared one-scalar-error budget instead of deleting every mismatched candidate.

## Model and invariant
Same three wear-feedback fixtures as 003. Graph edge set fixed, traversal cost changes. Known transition rule, horizon and initial state. Trusted exact terminal state revealed only after all interior observations. No repeated reads. At most one selected scalar receipt may be replaced by any different value; no simultaneous erasure, multi-scalar or endpoint error modeled.

For each candidate history h, e(h) is its mismatch count against received values, discard only when e>1. Remaining budget b(h)=1-e(h). Consider two surviving distinct histories i,j with the same endpoint. Let F be their Hamming distance across all available scalar observations strictly after the current cut, and d(M) their distance across the selected current mask M. Require
```
d(M) + F > b(i) + b(j)
```
Choose a minimum-cardinality satisfying mask; ties resolved by numeric mask order. This choice precedes observation. At each coordinate where their predictions differ, any common receipt must disagree with at least one of them. If both survive, their combined remaining budget falls by at least d(M), hence F still exceeds the new combined budget. This maintains viability; at the final interior cut F=0 so two same-endpoint candidates cannot both survive. The true history is never discarded under the stipulated fault budget. Initial feasibility follows from full interior distance >=3 for all same-endpoint pairs (observed minima 4,3,3). This proves the invariant for the finite model, not global optimality or actual witness authenticity.

## Exhaustive branch replay
At each chosen scalar, enumerate all values predicted by currently surviving candidates plus a representative -1 for any value outside that finite set (counters nonnegative). All other values in that class cause the same mismatch update for every candidate. Generate each candidate's exact tuple, and if it has unused error budget, every single-coordinate differing replacement class. Partition by received tuple, carrying mismatch counts. At terminal group by trusted endpoint and assert uniqueness. Every clean history is checked exactly once and each history has corrupted branches. Counts are history/transcript equivalence classes, not distinct real-valued corruptions, probabilities or independent experiments.

| Model | Clean histories | One-error classes | Full reads | Fixed uniform robust reads | Any fixed lower bound | Clean adaptive mean | Clean range | Worst all branches |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Diamond | 104 | 2968 | 25 | 20 | 15 | 13.807692 | 10–17 | 17 |
| Bypass | 484 | 19938 | 30 | 25 | 25 | 20.566116 | 13–25 | 25 |
| Bypass 7 | 1156 | 56524 | 36 | 30 | 30 | 24.415225 | 16–30 | 30 |

Totals: 1744 clean, 79430 one-error classes, 732109 viability checks, 29193 terminal transcript classes before endpoint filtering, no same-endpoint ambiguity. Every clean mean is strictly below the corresponding fixed lower bound. Uniform fixed baseline is minimized over fixed channel masks sampled every interior time. Any fixed time/channel schedule lower bound sums minimum mask sizes hitting at least three differing scalar coordinates for each pair differing at only that cut. This bound is attained by the uniform mask in the two bypass fixtures, but not established attainable in diamond. No worst-case advantage over optimal fixed policy is claimed. Clean means uniform over legal histories; corrupted-class means in JSON are descriptive only, not expected costs without a fault distribution.

A bypass trace in result.json has five surviving candidates at t=5, none compatible with every receipt exactly. True history uses routes [0,0,1,2,0,0]; true t=5 selected first counter is 3, received 2. Trusted endpoint [4,1,1,1,1,0] resolves uniquely. The algorithm retains the history despite contradiction, but does not assert error merely because a hypothesis conflicts.

## Reproduce
Run `node experiments/convergence-004/run.cjs` and compare with result.json. The JS function executed during artifact generation; committed Node entry not independently replayed. Import capability.json into Permanence as HELD, do not fabricate reviewer. No hardware or donor runtime invoked.

## Transfer boundaries
MOTIF: retain hypotheses with explicit discrepancy budgets; ALEX/MEMENTO: preserve conflicting source readings without assuming independence; Dogram: pressure-test pair separation; reLATTE: receipt authenticity distinct from observation consistency; GHoT/HUMKIN: transient fault diagnosis with declared model; JAR;VIS: propose timely checks, not automatic surveillance. These are candidate integrations. A false human account is not equivalent to an arbitrary scalar fault.

Next: allow unknown transition models, uncertain endpoints, correlated failures and abstention; test whether a policy can recognize its own model's insufficiency. More than one error or an out-of-model history can silently yield a wrong answer; no guarantee beyond scope.
