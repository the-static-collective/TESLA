# CONVERGENCE 003 — KAIROS / The Irreplaceable Moment

Status: executed synthetic computation, held candidate, not independently reviewed. No live donor execution or physical validation.

## Inherit
[CONVERGENCE 002](../convergence-002/README.md) found histories with identical endpoints and identified sufficient fixed counter channels. This experiment inherits the history code but changes the observation policy. Same two weighted wear-feedback networks, plus a seven-event transfer fixture. Edge set is fixed; weights change on traversal. Known initial state, known transition rule and horizon, exact measurements. Endpoint is revealed only after interior reads. No actual future route or actual endpoint is available to the selector.

## Deadline policy
For each pair of legal trajectories with the same terminal state, define its deadline as the last interior time at which any available counter differs. At each cut keep only histories compatible with prior actual receipts. Find pairs within that candidate set whose deadline is now. Choose the smallest set of channels that hits every such pair's difference mask. If tied, choose the subset with smallest sum of squared partition sizes (uniform ensemble), then numeric mask order. The selection is made before reading current values, then the candidate set is partitioned by those values. If there are no critical pairs, read nothing. At the final cut filter by trusted endpoint.

Invariant: if a same-endpoint pair survived together at the final filter, then it survived together at its last distinguishing cut. The chosen mask had to separate it there, a contradiction. This guarantees unique recovery for all histories in the declared ensemble, absent errors. It does not prove optimal adaptive cost. Full ensemble is prospectively enumerated; decisions are conditional only on prior readings, not actual future.

## Baselines and results
All legal trajectories are uniformly weighted for the mean. Cost = scalar channel readings, not bits, storage overhead, search computation or physical sensor cost. Full terminal receipt is common and excluded. Fixed deadline schedule selects a minimum mask covering every global deadline pair at each cut; valid but not necessarily optimal. A lower bound for ANY fixed time/channel schedule sums, over cuts, the minimum hitting-set sizes of same-endpoint pairs that differ exclusively at that cut. No reads at other times can distinguish such pairs. Bound is not asserted attainable.

| Model | Histories | Full reads | Prior fixed-channel | Valid fixed deadline | Any fixed lower bound | Adaptive mean | Adaptive range |
|---|---:|---:|---:|---:|---:|---:|---:|
| Diamond 6 | 104 | 25 | 10 | 9 | 5 | 6.076923 | 4–7 |
| Bypass 6 | 484 | 30 | 15 | 12 | 10 | 8.661157 | 5–10 |
| Bypass 7 | 1156 | 36 | — | 15 | 12 | 10.332180 | 7–13 |

All 1744 histories uniquely recovered in replay. 71,448 same-endpoint pairs examined (1420+9450+60578). The adaptive mean beats the fixed lower bound strictly in the two bypass models, but not in the diamond; do not claim superiority over optimal fixed schedules there. Worst-case adaptive cost equals fixed lower bound in bypass 6 and exceeds it in bypass 7, so average superiority is not a worst-case claim. The zero-read policy states are conditional branches, not individual moments in a physical system.

## Reproduction
Run `node experiments/convergence-003/run.cjs` and compare JSON with result.json. The exact JS function was executed during creation; committed Node entry not independently replayed. Per-history replay uses the saved decision table keyed by time and prior candidate set; validates terminal uniqueness and read count. All fixtures selected by same investigator. No independent reviewer. Import capability.json into Permanence as HELD.

## Relevance and next gate
MEMENTO / ALEX / Formation Trace: preservation relative to a target and a finite model, not universal memory compression. MOTIF: choose discriminating questions under deadlines. GHoT: instrument scheduling with explicit constraints. reLATTE: receipt semantics/authenticity separate from inferential sufficiency. FIELDWORK: sensor selection before potential loss of evidence. No native runtimes called. No autonomous monitoring or data collection. Next: robust observation when a scalar read may lie or vanish; track uncertainty sets, model misspecification and unknown endpoints; compare compute cost and actual encoded bits; independent reproduction before admission.
