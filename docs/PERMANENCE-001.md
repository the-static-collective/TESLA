# PERMANENCE 001 — inherit the capability, not the belief

An earned discovery should remain usable by later minds and reopen previously blocked questions. This prototype separates a capability candidate, a separately attributed review, and a proposed frontier reconsideration.

## Records
- `fieldwork.capability.v1`: versioned title, attribution, scope, tags, method, evidence, reproduction instructions, limits, redistribution permission and unique ID. New candidates always start HELD.
- `fieldwork.capability-review.v1`: append-only local decision referencing a candidate, reviewer attribution, actual checks, review scope and reason. A reviewer label different from the author's is required but does not authenticate independence. Latest locally recorded decision controls matching; earlier reviews survive. A review cannot change the candidate.
- `fieldwork.reconsideration.v1`: links the capability/version, review and earlier frontier. Tag overlap plus local scoped acceptance only permits a proposal. It does not prove applicability or solvability. Rejection, HOLD or supersession excludes future matching without erasing the history.

## Run
Serve the existing checkout locally and open permanence/index.html. Enter a candidate, or explicitly import a capability or frontier JSON. Record a separately attributed review after checking the evidence. Export an individual candidate, a reconsideration proposal or the entire local ledger for backup/inspection. Do not enter secrets or identifying information unnecessarily.

```sh
node permanence/test.cjs
```

The synthetic core checks cover held exclusion, scoped acceptance, same-author rejection, invalid tags, duplicate IDs, mismatched targets, missing review evidence, nonmatching frontiers, supersession and historical preservation. No physical experiments or independently authenticated reviewers are implied.

## Limits
This is in-memory, local, manual. Export before closing; the ledger export is an archival record, not yet a restorable application backup. Only individual candidates/frontiers can be imported; no imported review or claimed approval grants authority. No remote submission, synchronization, digital signature, automated proof review, capability execution or third-party notification. A later local reviewer can reject an earlier accepted candidate. Review identity and permission are declarations, not verified credentials. No claim of irreversible truth or eternal storage.

Next: independently tested archive restoration, source-owned reLATTE verification, human-approved evidence admission, and actual reproducible results on a concrete FIELDWORK question. Reuse native JAR;VIS Commons only for explicitly authorized held contributions. 
