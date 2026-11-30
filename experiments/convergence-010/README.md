# CONVERGENCE 010 — The Living Witness

Status: executed finite synthetic computations; HELD candidate. No actual independent custody, signed receipt, trusted timestamp, network deployment or independently reviewed result.

## Architecture
Reuse the three contexts, eight initial states and five-event alphabet in [009](../convergence-009/README.md). Primary: endpoint-conditioned history rank. Backup: at time two preserve global prefix index a in 0..287 (eight initial values times 36 two-operation words), which identifies both the initial state and first two operations. At time five preserve index b of the actual three-operation suffix among suffixes connecting that checkpoint state to the trusted endpoint (at most 216 possibilities). This is a second reconstruction path. The time-two checkpoint can be recorded before future operations occur. Code parity shards are created only at time five, so no guarantee of full backup availability before then.

At finalization encode (a,b) over prime field F_521 as
```
[a, b, a+b, a+2b, a+3b] mod 521
```
Each slot is modeled as independently retained; two systematic data slots and three redundant slots. Any two rows of the generator matrix are independent, so distinct payloads agree in at most one slot; minimum Hamming distance is four. Thus 2e+s<4 guarantees unique reconstruction for e substituted field symbols and s known erased symbols. Tested profile e<=1,s<=1, requires at least four slots; no assumption that independence is established by labels. Enumerate every available row pair, solve the linear equations, keep payloads with at most one disagreement against received slots. Validate prefix/suffix ranks and endpoint. If valid primary and backup disagree, HOLD_CONFLICT; if too few slots, HOLD_INSUFFICIENT_SHARDS. Primary is not automatically trusted or promoted. The backup returns a scoped recovery when assumptions hold.

## Results
| Context | Histories | Mixed loss + corruption cases | Primary mean bits | Unprotected checkpoint+suffix mean bits |
|---|---:|---:|---:|---:|
| Nondegenerate | 62208 | 1244160 | 11.052967 | 12.445682 |
| Degenerate | 62208 | 1244160 | 13.207787 | 15.112156 |
| Signed transfer | 62208 | 1244160 | 12.523084 | 13.988072 |

First benchmark uses a simple endpoint-class index for the primary, not the exact streaming rank ordering. Exhaustive clean recovery and every ordered lost-slot/bad-slot pair on every history with a deterministic nonzero error value; primary absent on all mixed-fault trials. Additionally, for one selected history in each context, exercise all 520 nonzero replacement deltas across all 20 ordered slot pairs (31200 tests total). All pass. General arbitrary-value guarantee follows from distance four, not merely sample testing. Protected backup uses five fixed ten-bit field symbols, 50 bits total, excluding primary, identity, framing, timestamps, table/model storage, endpoint, authentication and transport. Redundancy costs resources.

Second benchmark streaming-check.cjs implements the exact predecessor-block streaming rank of 009 and separately decodes coded checkpoint/suffix for every history (one additional representative mixed fault per history). 186624 primary round trips and 186624 backup mixed-fault recoveries. For each nonsingleton endpoint class, compare an adjacent valid but incorrect primary rank with recovered backup: 186585 disagreements, 39 singleton-history cases. This checks conflict distinction, not adjudication or actual signature verification. Examples include simulated holder labels, slot positions, model reference, checkpoint time and primary rank; labels are NOT attributed signatures.

## Hostile counterexample
Payload (0,0) produces [0,0,0,0,0]. Alternative (0,1) produces [0,1,1,2,3]. Corrupt three slots to [0,1,1,2,0]. This is distance one from the alternative, distance three from truth. With primary absent, decoder selects the wrong but valid history in all three synthetic contexts. With intact primary, explicit conflict yields HOLD. This is an out-of-budget failure, not a violation of the stated guarantee. If both paths are corrupted consistently, even agreement need not establish truth. No claim of unbounded resilience.

## Reproduce
```sh
node experiments/convergence-010/run.cjs
node experiments/convergence-010/streaming-check.cjs
```
Compare result.json and streaming-check.json. Both JS functions executed during creation; committed Node entry points not independently replayed. Import capability.json only as HELD.

## Crossings
MEMENTO: compact primary rank with separate reconstructive backup; KAIROS: witness timing; Static Dictionary: version-pinned operation semantics; GHoT: potential separately operated custody slots; reLATTE: actual attributable receipt, identity, consent and admission via native contract; ALEX: preserve disagreement and independent source records. No native runtime invoked. Real custody needs authenticated per-slot framing, model/endpoint verification, durable independent storage, readback and explicit retention/exit policy. Encoded history remains sensitive and reconstructible, not private merely because compressed. Next: test actual source-owned signed crossings and restore from separately retained records, or expand the mathematical fault model with explicit common-mode loss. No compulsory history collection.
