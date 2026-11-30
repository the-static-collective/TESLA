# CONVERGENCE 009 — Conservation of Witness

Status: executed finite synthetic computation, HELD candidate. No independent review, physical validation, native donor invocation or authenticated event history.

## Inherit
[008](../convergence-008/README.md) separates final-map equivalence from formation-history equivalence. Use its six explicitly lifted affine state operations from dictionary/relations.json (blob c4cb9c988feba418f3a7fcf8c3007a302d593600). Three fixed contexts (2,3,1), (0,2,0), (1,-2,0) for x,y,q. Initial z in {-4,-3,-2,-1,0,1,2,3}; exactly five operations, all words allowed. Context, model, horizon and final z trusted. Uniform histories for cost means. These are constructed mathematical maps, not physical mechanisms.

## A — known word, unknown initial state
All maps except SD-003 are injective on integer z. With no overwrite, invert known word, needing zero additional state bits. If a word contains SD-003, the entire initial range collapses at the first overwrite. The known injective prefix maps eight possible initial values to eight distinct pre-states. Record that predecessor's rank at the first overwrite (3 bits), then reverse its known prefix. Later overwrites do not need additional receipts for this target alone. Given known word and final state, eight indistinguishable initial values require at least 3 fixed-width bits. Tested 62208 histories per context: 25000 zero-bit and 37208 three-bit cases each.

## B — unknown word, complete history, append-only local witness
Precompute reachable state layers and predecessor fibers P_t(s) consisting of pairs (previous z, operator ID) whose output is s. Include distinct operator IDs even when values coincide. At each transition append rank of actual predecessor pair in deterministic ordering, width ceil(log2 |P_t(s)|). Zero width if unique. This is minimal fixed-width *local* code for all possible predecessor pairs given s. Decode backwards using known endpoint, layer, deterministic table and receipt framing. Recover previous z and operator, consume corresponding suffix, repeat. It is not globally minimal. Test every history, plus one bit flip at every position in each parity-framed receipt; one parity bit detects any single substitution but does not correct it or authenticate data. A dropped-bit ambiguity witness is retained in each context.

## C — streaming history rank, endpoint-conditioned optimum
Let N_t(s) be number of legal prefix histories ending in state s at time t. N_0(s)=1 for each allowed initial state. For each possible predecessor pair p=(u,i), reserve a contiguous block of size N_(t-1)(u), ordered deterministically within the endpoint fiber. Let O_t(s,p) be its starting offset. Then
```
N_t(s) = sum over p in P_t(s) of N_(t-1)(u)
r_t = O_t(s,p) + r_(t-1)
```
Maintain rank r_t within [0,N_t(s)-1]. This update requires no actual future events; precompute finite model tables. To decode, locate containing predecessor block, subtract offset and repeat backward. Induction: disjoint blocks partition precisely the full prefix history class, so rank is bijective; at t=0 rank is zero. Any fixed-width code conditional on endpoint requires at least ceil(log2 N_t(s)) bits by counting. This rank achieves it exactly, at each step. This is an endpoint-conditioned fixed-width result, not universal optimal coding across variable lengths or different side-information models. The rank is mutable, not an append-only independent witness. Exact BigInt counts used. Endpoint and code framing, model storage, time, tables, computation, authentication and fault protection costs excluded.

| Context | Histories | Endpoint count | Largest endpoint fiber | Opcode log + first overwrite mean bits | Local receipt mean bits | Streaming rank mean bits | Rank max bits |
|---|---:|---:|---:|---:|---:|---:|---:|
| Nondegenerate | 62208 | 121 | 10368 | 16.794367 | 14.226273 | 11.052967 | 14 |
| Degenerate | 62208 | 84 | 29436 | 16.794367 | 17.526379 | 13.207787 | 15 |
| Signed transfer | 62208 | 89 | 13700 | 16.794367 | 15.633632 | 12.523084 | 14 |

Full history recovery: 186624/186624 for local receipts and again for streaming rank. 3134430 parity substitution checks on framed local receipts. Local method can cost more than simple opcode log (degenerate context); it preserves incremental receipt structure, whereas rank sacrifices independently inspectable append-only provenance for compactness. A simple log uses 3 bits per operation plus 0/3 state bits; exact counts and all costs in JSON. No claim of actual memory consumption or runtime superiority.

## Reproduce
```sh
node experiments/convergence-009/run.cjs
node experiments/convergence-009/streaming.cjs
```
Compare result.json and streaming.json. Both JS functions executed during creation; committed Node entry points not independently replayed. Import capability.json only as HELD. No reviewer invented.

## Witness, provenance and privacy
Mathematical reconstruction from a trusted rank does not establish that recorded operations actually occurred. Source-owned signed receipts, consent, selective disclosure and independent custody are separate. The rank may expose the entire history when combined with endpoint/model; do not treat compression as privacy. Preserve original records when provenance matters. KAIROS can identify loss boundaries; Dogram can test exact maps; reLATTE can authenticate crossings under its native contract; MEMENTO can explore target-relative memory. None of those donor runtimes invoked here.

Next gate: checkpointed rank plus append-only source receipts, fault-tolerant recovery under lost/corrupted checkpoints, uncertain model, and independent verification. Compare total encoded cost including checkpoints and tables. No compulsory history collection.
