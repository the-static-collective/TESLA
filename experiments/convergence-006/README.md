# CONVERGENCE 006 — Genesis of the Unknown Operator

Status: executed same-investigator synthetic computation, HELD candidate. No claim of new fundamental mathematical primitives, autonomous general intelligence, physical mechanisms or independently reviewed result.

## Inherit
[005](../convergence-005/README.md) tested hand-supplied completed models and a manually expanded grammar. Here the search generates expressions rather than selecting from a hand-written list of completed formulas. Operator primitives and feature vocabulary remain investigator-supplied.

## Experiment A — symbolic residual construction

Use resettable imposed route prefixes, diamond network and known additive wear baseline. Define x = edge 0 wear, y = edge 4 wear, z = consecutive route repeats, q = probe includes edge 3 (0 or 1). The target is observed cost minus known baseline, not the full physical mechanism. Enumerate binary expression trees using leaves x,y,z,q,0,1,2 and +,-,* up to 5 nodes. Canonicalize integer polynomial coefficient maps without consulting observations. Replacing equivalent subexpressions with smaller representatives preserves polynomial semantics and the node-budget reach. 2842 generation attempts, 668 unique polynomials; 318 affine candidates of same bounded grammar.

Freeze deterministic sample sets: 96 training probes (prefix lengths 2–4), 64 validation (length 5), 64 later challenge (length 6), 64 alternate bypass graph (length 5). These are selected by a fixed seeded sampler, not a statistically independent random sample or blind externally supplied dataset. Same feature definitions and synthetic target functions on both graphs.

Select minimum node-size compatible polynomials with <=1 discovery mismatch, HOLD if none or tied. Freeze unique candidate before evaluating validation; HOLD if >1 validation mismatch. Subsequent challenge and transfer are separately reported; compatibility is scoped, not a causal claim. Clean and corrupted versions of nine targets, with a fixed replacement at one training and one validation coordinate. Not exhaustive fault enumeration.

| Target | Result |
|---|---|
| xy | constructed |
| x(y+1) | constructed as x+xy |
| xy-z | constructed |
| x²+z | constructed |
| xyq | constructed |
| xy+1 | constructed; sensor vs physical offset indistinguishable |
| max(0,x-y-1) | HOLD_GRAMMAR |
| x²y² | HOLD_GRAMMAR under five primitive nodes |
| xy + 7 at prefix length >=6 | xy fits early probes, fails 64/64 later |

All six representable targets recovered with both clean and fixed-corrupted inputs, zero mismatches on later and alternate-network clean probes. Affine candidates fail all these nonlinear targets. Late alias also passes alternate network at length 5; it fails at length 6. Initial validation cannot certify future behavior. A constant residual cannot by itself localize a sensor bias vs actual system offset.

## Experiment B — inherit a constructed operator

Select the exact polynomial xy from the clean bilinear result as HELD experimental macro H001, counting its invocation as one macro node, expanded definition as three primitive nodes. Keep prior result and original grammar. Re-run bounded construction with one extra leaf; compare at the same five *representation-node* budget, not same primitive or computational budget. Catalog grows from 668 to 1058 distinct polynomials (2842 to 4424 generation attempts).

| Target | Original grammar | Macro grammar | Macro / expanded nodes |
|---|---|---|---|
| (xy)² | HOLD | H001*H001 | 3 / 7 |
| (xy)²+z | HOLD | z+H001*H001 | 5 / 9 |
| xy(z+1) | HOLD | H001*(z+1) | 5 / 7 |
| max(0,x-y-1) | HOLD | HOLD | — |

Three composed targets pass validation with one deliberately corrupted value and all 64 later and 64 alternate-network clean observations each. The threshold remains unsupported. Targets were deliberately chosen by same investigator for this exploratory composition challenge; probe sets reused across experiments. Macro is a named reusable construction unit, not new fundamental expressivity. Expanded costs and larger search catalog retained. No claim of computational speedup, optimal expanded formula or superiority over a larger primitive budget.

## Reproduce
```sh
node experiments/convergence-006/run.cjs
node experiments/convergence-006/inherit.cjs
```
Compare with result.json and inheritance.json. JS functions executed during artifact creation; committed Node entry points not separately replayed. Import capability.json as HELD in Permanence; no independent review fabricated.

## Donor crossings
MOTIF transformation induction and Method Foundry: candidate operator synthesis; Dogram Ω: bounded calculation and inspectable expression execution; DaVinci: compose reusable construction units; ALEX/MEMENTO: retain prior failures and derivation; KAIROS: select distinguishing probes; reLATTE: future attributable review. Native runtimes not invoked.

Next gate: source-owned operator passport, executable equivalence proof and versioned dependency expansion; independently authored challenge fixtures; compare equal expanded-size and equal compute budgets, test admission/withdrawal and compositional error accumulation. Add new primitives only through explicit proposal, semantics, cost and review. A successful formula is not yet a physical explanation.
