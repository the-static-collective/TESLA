# CONVERGENCE 002 — Formation history and temporal receipt selection

Status: executed finite synthetic experiment, HELD capability candidate. Not a claim of new physics, empirical validation, authenticated provenance, or independently reviewed result.

## Inherit CONVERGENCE 001

[001](../convergence-001/README.md) used minimum Hamming separation of exact graph-gradient observations for reconstructing a static anchored state. Here the same error-distance principle is applied to dynamic histories conditional on a trusted endpoint, not by assuming the static graph min-cut theorem survives unchanged.

## Model

Two fixed candidate graphs: diamond with cross edge, and diamond with cross edge plus direct bypass. Edge indices and permitted simple paths are in run.cjs/result.json. State w is the edge wear vector, initially zero. At each of six events choose any listed route whose sum of base edge cost plus current wear is at most one above the minimum route cost. Increment every traversed edge counter by one. Thus the weighted graph changes with each flow, but its edge set is fixed; the wear updates are additive, and legality depends on the prefix.

Enumerate every lawful choice sequence. The trusted final wear vector partitions histories into classes. An observation schedule records some interior time cuts t=1..5; within a cut record exact cumulative edge counters from a chosen subset. Histories collide if final wear and all retained receipts agree.

## Distance rule

For any two distinct legal histories with the same trusted endpoint, define d as the number of scalar receipt coordinates where they disagree. Let D be the minimum over those pairs. For fixed receipt selection, D>=1 gives unique reconstruction; D>=2 permits one scalar erasure or detection of one changed scalar; D>=3 permits unique correction of one changed scalar. Reason: radius-one Hamming balls about two codewords are disjoint at distance >=3. This is standard coding theory, applied here to a constrained history code. No secret/signature/identity guarantee follows.

## Observed results

| Fixture | Lawful histories | Endpoints | Largest collision | Same-endpoint pairs | Min fixed channels recover / detect / correct |
|---|---:|---:|---:|---:|---|
| Diamond | 104 | 6 | 48 | 1420 | 2 / 2 / 4 |
| Diamond + bypass | 484 | 14 | 62 | 9450 | 3 / 4 / 5 |

For each fixture enumerate all 32 schedules of interior cuts with all channels, plus all 2^E fixed channel subsets sampled at all five cuts. Every full-recovery schedule requires all five interior times; omitting one is insufficient even with all counters at remaining times. Full schedules still need only selected channels. Min fixed-channel cost is not a claim of globally optimal adaptive or arbitrary time/channel sampling. Channel choices attaining D>=3 have 20 and 25 scalar receipts respectively. For one history per fixture, test each scalar position as an erasure or corruption (+7): 45/45 each. The exhaustive pair distances also prove unique recovery under that bounded model for every enumerated history and arbitrary single-scalar error.

A witness in diamond: paths A B A B A B versus A B A B B A (A upper, B lower). Final wear (3,3,3,3,0) is identical; at cut 5 wear differs (3,3,2,2,0) versus (2,2,3,3,0); other cuts agree. Whole-cut disappearance cannot be corrected by adding more counters at other times. A single-scalar failure is not a whole-time failure or correlated sensor outage.

## Reproduction

Run `node experiments/convergence-002/run.cjs` from checkout. Compare with result.json. JS computation executed during artifact generation. A separately implemented Python enumeration by the same assistant cross-checked history counts, endpoint counts, schedule counts and fixed channel minima; not independent human or external model replication. Committed Node entry has not been independently replayed. Import capability.json into Permanence as HELD; do not invent an acceptance review.

## Source-owned crossings

- National Treasure [boundary–flow clue](https://github.com/the-static-collective/national-treasure/pull/49): a narrow test of geometry constraining flow and flow changing geometry, not common-force evidence.
- [MOTIF](https://github.com/the-static-collective/MOTIF): use competing legal histories and select discriminating observations. Native runtime not invoked.
- [Dogram](https://github.com/the-static-collective/Dogram): pressure receipt ablation and compare same-endpoint histories.
- [ALEX.2](https://github.com/the-static-collective/ALEX.2), [reLATTE](https://github.com/the-static-collective/reLATTE), MEMENTO and Formation Trace: distinguish endpoint/state snapshots from retained occurrence-specific relations and provenance.
- GHoT / HUMKIN: potential operation-history diagnosis only with a declared transition and failure model.
- Physical FIELDWORK: simple stationary flow/route analog or instrumented low-energy wear proxy; real wear and measurement noise are not modeled or tested here.

Next: varying time/channel schedules, adaptive observation, correlated faults, hidden transition laws, resource constraints, and trusted versus untrusted endpoints. Avoid converting a countermodel into a universal history law.
