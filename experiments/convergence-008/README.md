# CONVERGENCE 008 — Grammar of Discovery

Status: executed same-investigator symbolic experiment; HELD candidate. No independent review, physical validation, live donor invocation or authority inferred.

## Contract
Read the six version-pinned entries in [Static Dictionary](../../dictionary/registry.json), source blob 3c47b416445edc4409c55b52fe6843847089f337. A scalar polynomial p is not a state transition. For this experiment only, lift it to T_p(x,y,z,q)=(x,y,z+p(x,y,z,q),q), holding x,y,q fixed, with x,y,z integers and q in {0,1}. This deliberately chosen lift yields six maps affine in z: f(z)=a_f*z+b_f(x,y,q). Coefficients are small exact integers here, b has q degree at most one. This is a mathematical construction, not a discovered physical law. Compositions remain within the stated affine-z class.

For f followed by g: (a_g*a_f, a_g*b_f+b_g). Exact canonical equality tests commutation in this domain: the difference is (a_g-1)b_f-(a_f-1)b_g. Distinct canonical polynomials here imply different functions on the domain: linear in binary q, polynomial in unrestricted integer x,y. Witness search is secondary to exact symbolic comparison. Tested 250 input tuples, both orders of 21 pairs including self-pairs, 10500 composition checks.

## Results
Four translation maps (SD-001,002,005,006) commute pairwise and are integer bijections for fixed context. Six of fifteen distinct pairs commute, nine do not. SD-003 overwrites z with xy: all initial z values collapse. SD-004 maps z to 2z+x²: injective, not surjective on integers, inverse exists on image iff output-x² is even. Each of five injective maps passes 250 inverse round trips. No mutual inverses within the six original lifted operations. Inverse formulas may be separately proposed; no automatic admission.

Example x=2,y=3,z=1,q=1: SD-001 then SD-004 gives 18; SD-004 then SD-001 gives 12. SD-003 maps z=1 and z=2 both to 6. A witness of prior z would recover that particular lost state, but not necessarily its formation history.

## Benchmark
Enumerate all words length <=5 in fixed six-operation alphabet, including empty word identity. Compare raw breadth-first expansion of every word with breadth-first expansion of each newly reached canonical map once. Since equal maps composed with the same next operation remain equal, pruning equivalent prefixes preserves reachable maps and shortest word lengths by induction. Verified both exact sets and minimum lengths.

| Method | Generation attempts | Distinct maps including identity | Targets within 1000 attempts |
|---|---:|---:|---:|
| Raw | 9330 | 1261 | 5/12 |
| Canonical-map deduplication | 2340 | 1261 | 6/12 |

75% fewer generation attempts to exhaust this finite state-map search, not measured wall time or equal-total-compute benchmark. Twelve challenge words chosen by same investigator; first-attempt prefix metric dependent on enumeration order. Neither strategy reaches all targets within budget.

## The boundary with KAIROS
State equivalence != formation equivalence. The construction search is allowed to merge semantically equal maps because its target is a final map, not an operation history. A history observer must retain order or independent receipts where different words alias. Even bijective individual maps may commute, losing order information at endpoint. An overwrite destroys input distinctions; no later deterministic map recovers them without independent information. Thus retirement/dedup of working search nodes is not permission to erase provenance or original records. Revisit CONVERGENCE 002–004 for target-relative witness sufficiency.

## Reproduction and interfaces
Run node experiments/convergence-008/run.cjs and compare result.json. The JS function ran during artifact generation; committed Node entry not independently replayed. Read dictionary/relations.json for exact pair maps, witnesses and inverse conditions; dictionary/grammar.html is a local reader and bounded interactive demonstrator, browser acceptance not yet tested. Import capability.json only as HELD. MOTIF, Dogram Ω, KAIROS and reLATTE are candidate donor crossings, not invoked runtimes.

Next: construct receipt-aware relation algebra (map plus formation witness), test safe pruning under different reconstruction targets, then compare admissible observation schedules with and without irreversible operations. Preserve discarded word witnesses when provenance is the target.
