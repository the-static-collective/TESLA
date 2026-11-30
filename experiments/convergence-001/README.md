# CONVERGENCE 001 — relational reconstruction under loss and corruption

Status: executed synthetic calculation; capability HELD for review. Not a novel graph theorem, measured machine, distributed clock deployment or native donor execution.

## Question

How little relational evidence reconstructs a state, detects corruption and corrects it? Choose a minimum-cost subgraph of a finite candidate measurement network for each guarantee.

For anchored state x and oriented edges uv, y(uv)=x(v)-x(u). For two distinct anchored states their difference z has z(anchor)=0 and at least one other value. A nontrivial level-set cut of z has every crossing edge changed. Conversely shifting one side of a minimum cut not containing the anchor changes exactly the crossing measurements. Thus the minimum number of changed edge observations between distinct states is the graph minimum edge cut k. For connected graphs: k>=1 gives unique nominal recovery; k>=2 survives one edge erasure and detects one nonzero corruption; k>=3 uniquely corrects one arbitrary edge corruption (two radius-one observation sets cannot intersect). The exact proof assumes a noise-free static model and one known anchor. A cycle can detect a single bad value but cannot necessarily localize it.

## Executed
Run `node experiments/convergence-001/run.cjs` and compare to result.json. The same JS computation was run while producing the artifact; the committed Node command has not been independently replayed. Enumerated every subset of two declared synthetic networks, cross-checked cut-based connectivity with reduced incidence matrix rank, recovered each nominal state, and tested deletion of each chosen edge and corruption by -7,-1,+1,+7. The two min-cut-3 networks corrected 32/32 and 36/36 trials; cycle witnesses give multiple possible states with one erroneous observation. Costs are invented dimensionless weights, not market prices. Floating rank check uses small incidence matrices and tolerance 1e-9; the cut proof is exact.

| Fixture | Nominal cost | Detect/erase cost | Correct cost |
|---|---:|---:|---:|
| 5-node machine fixture | 4 | 6 | 16 |
| 6-node clock offset transfer | 8 | 12 | 21 |

Second fixture changes graph, weights, latent values and units. It inherits the mathematical method, not empirical confirmation; both fixtures were chosen by the same assistant. Clock offsets require comparable measurement times and known/removed path delays.

## Crossings

- [National Treasure hostile bounty board](https://github.com/the-static-collective/national-treasure/blob/main/clues/mutated-mathal-model-repeel-hot-bounty-board.md): compare common grammar without asserting common physical mechanism.
- [MOTIF](https://github.com/the-static-collective/MOTIF/blob/main/docs/REASONING-SPINE-BRANCH-GARDEN-001.md): retrospective native-format hypothesis discrimination fixture motif-case.json; run separately using native CLI after checking schema. No MOTIF runtime invoked here.
- [Dogram](https://github.com/the-static-collective/Dogram): graph ablation/reachability checks can independently pressure the topology; native run pending. Current experiment uses its own graph cut/rank implementations, not borrowed receipt authority.
- [GHoT](https://github.com/the-static-collective/GHoT): future offer for bounded computation and node/edge-loss checks; no live dispatch.
- [ALEX](https://github.com/the-static-collective/ALEX.2): preserve claim-to-artifact source distinctions. [reLATTE](https://github.com/the-static-collective/reLATTE): future source-owned crossing verification, not signed here.
- FIELDWORK Permanence: capability.json can be imported explicitly as HELD; no reviewer invented. If independently reviewed and locally accepted, its tags can propose reconsideration of matching frontiers. No automatic solving.
- JAR;VIS: human-reviewed independent reproduction invitation may be carried manually to the existing Commons; no submission made.

## Next hostile tests
Correlated sensor/node failures, bounded noise, uncertain anchor, drifting clocks, latency asymmetry, inconsistent graph cycles, large graphs and scalable optimization. Physical test: low-risk small stationary ruler/fixture measurements with repeatability estimates; no exact-arithmetic guarantee for real noisy data. Keep ordinary baseline and disclose calibration error. Re-evaluate applications to radio, acoustic transfer, provenance, or archives only after specifying an actual measurement model; graph similarity alone is not evidence.
