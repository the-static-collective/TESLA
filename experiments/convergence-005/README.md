# CONVERGENCE 005 — THE UNKNOWN WORLD

Status: executed finite synthetic experiments; held candidate. No claim of autonomous world-model invention, novel physics, independent review or live donor execution.

## Inheritance and departure
[004](../convergence-004/README.md) reasoned despite one incorrect scalar receipt under a known world model. Here the world model is itself uncertain. Use controlled, resettable route-prefix interventions in the same diamond route vocabulary. Unlike previous experiments, routes are imposed inputs, not choices constrained by minimum cost. Probe a scalar predicted route cost after the prefix. The additive wear baseline is extended by a known five-feature dictionary: cross-edge gain, cross-edge transfer, repeated-route history, threshold wear, and switched-route history. These are invented functions, not measured physical laws.

## Experiment A: frozen model family and observation plan
The 51 models consist of the baseline, one or two active features with coefficients 1 or 2. Select six discovery probes from prefix lengths 1–4 and six separate validation probes from length 5. Greedy selection maximizes the number of still-insufficiently-separated candidate pairs distinguished by each probe. The design uses model predictions only before observing synthetic outcomes. Both selected sets have minimum pairwise Hamming distance 3; some probes have identical feature vectors despite different input sequences, so independence of actual physical error sources is not established.

At most one scalar value can be arbitrarily replaced **per phase**, including one in both phases. For each candidate, enumerate clean and one-replacement transcripts using all catalog-predicted values per coordinate plus a representative outside the prediction alphabet. All outside values have identical mismatch effects. Cross the two phase transcript classes. Counts are model/transcript classes, not real-valued fault counts or probabilities.

Decision:
1. No discovery candidate within one mismatch: HOLD_MODEL_FAMILY.
2. Multiple candidates: HOLD_AMBIGUOUS (not reached within this separated catalog).
3. Freeze unique discovery candidate; if validation exceeds one mismatch, HOLD_VALIDATION.
4. Otherwise BASE_COMPATIBLE or REVISION_SUPPORTED_WITHIN_FAMILY; neither means true.

Hamming distance >=3 ensures disjoint radius-one balls within the catalog. It does not separate arbitrary outside models from catalog members. A HOLD cannot by itself distinguish model misspecification, multiple errors, an unmodeled sensor process, or violated assumptions.

## Results
51 clean cases, 3774 discovery-only fault classes, 4284 validation-only fault classes, 317016 both-phase fault classes; 325125 total, all correct within the catalog.

| Outside-family synthetic world | First decision | Later result |
|---|---|---|
| Three simultaneous terms | HOLD_MODEL_FAMILY | Catalog missing a combination |
| Negative coupling | HOLD_MODEL_FAMILY | Catalog missing signed coefficients |
| Mechanism starts at length 5 | HOLD_VALIDATION | Baseline fit discovery but failed validation |
| Mechanism starts at length 6 | BASE_COMPATIBLE | Length-six probe exposes alias |
| Extension plus mechanism starting at length 6 | REVISION_SUPPORTED_WITHIN_FAMILY | Length-six probe exposes alias |

The two aliases agree exactly with a catalog member on all twelve earlier probes. No algorithm observing only those outcomes can distinguish them from that member. Both differ by +7 in the subsequent length-six challenge. Finite predictive success cannot exclude arbitrary future departures.

## Experiment B: bounded revision after failure
After inspecting A, manually expand the grammar to 345 candidates: original models; negative single coefficients; positive three-term combinations; original models plus a +7 onset at prefix length 5, 6, 7 or 8. The +7 and added feature classes are informed by the observed residuals and investigator knowledge of the synthetic fixtures. This is exploratory targeted revision, not blind model induction.

Keep original decisions and observations; fit the expanded catalog to all 13 previously available observations exactly (no injected faults in this follow-up). Freeze candidate predictions for 24 new probes from six length-seven input sequences, each probed on four routes, then evaluate the synthetic truth. All five worlds have one compatible extension and each passes all 24 fresh predictions. This is a prospective-in-code challenge within same-author synthetic fixtures, not independent external validation or fault-robustness evidence for the larger catalog. It cannot establish uniqueness outside that grammar or beyond the observed horizon.

## Reproduction
From repository root:
```sh
node experiments/convergence-005/run.cjs
node experiments/convergence-005/extend.cjs
```
Compare to result.json and extension.json. Both computation functions were executed during artifact generation; the committed Node entry points have not been separately replayed. Import capability.json into Permanence as HELD. Do not fabricate an independent reviewer.

## Composition
MOTIF: keep hypotheses and competing predictions explicit. Dogram: pressure exact discriminators. ALEX/MEMENTO: preserve original observations and revisions separately. KAIROS: choose observations before distinctions disappear. reLATTE: independently attributable reviews and source-owned receipts remain future crossings. FIELDWORK: new physical hypotheses need independently controlled, calibrated experiments. None of those native donor runtimes was invoked.

Next: automatic bounded grammar proposal from residual structure with strict complexity budget, blind external fixtures, adversarial observational aliases, explicit model-vs-sensor tests, cost accounting and abstention when information is insufficient.
