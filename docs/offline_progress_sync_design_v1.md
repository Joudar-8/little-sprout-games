# MontiSprout — Offline Progress Synchronization Design v1

Status: design proposal for Technical Foundation Gate A. This document does not implement or enable cloud progress writes.

## 1. Scope and invariants

This design covers completed learning sessions for registered parent accounts. Guest progress remains local and must never be uploaded or merged implicitly.

Required invariants:

1. A completed game session is recorded locally before any network request.
2. Every session has one stable, client-generated UUID created once for that completion. Retries and app restarts reuse the same ID and payload.
3. The server is the sole authority for accepting cloud sessions and updating cloud aggregates.
4. A session ID can affect aggregates at most once, even after timeouts, retries, duplicate delivery, or simultaneous requests from multiple devices.
5. The same session ID with a different canonical payload is a conflict, not a second completion.
6. A client cannot write session ledger documents or aggregate documents directly.
7. Guest data, registered-parent data, and each parent's child data remain isolated.
8. No unbounded array of applied session IDs is stored in a Firestore document.
9. Cloud sync status is separate from local learning progress. A network failure must not erase a locally completed session.
10. No production Firebase project, Cloud Function deployment, App Check enforcement, or billing change is authorized by this design.

## 2. Local event and outbox

Use IndexedDB, not localStorage, for the durable outbox. Define a versioned database (for example `montisprout_sync_v1`) with an object store keyed by `eventId`, plus indexes for `parentUid`, `childId`, `status`, and `createdAt`.

A queued event contains only the minimum learning-session facts:

- `schemaVersion: 1`
- `eventId`: UUID v4 generated once when the session is finalized
- `parentUid`: Firebase UID for registered accounts; absent for guest events
- `childId`
- `gameId`
- `categoryId`
- `learningLevel`
- `starsEarned`
- `durationSeconds`
- `completedAt`: client timestamp in ISO 8601 UTC
- `status`: `pending | in_flight | accepted | rejected`
- `attemptCount`, `lastAttemptAt`, `lastErrorCode`

Do not store child names, email addresses, raw authentication tokens, or free-text child input in session events. Keep guest events in a local-only namespace and never submit them to the registered-account sync worker.

The local transaction must atomically persist the event and update the local UI's progress projection. If the IndexedDB transaction fails, do not report the completion as durably saved. If the network is unavailable, retain the pending event and show local progress with a clear pending-sync state.

## 3. Cloud data model

Use bounded, independently addressable documents:

- `/parents/{parentUid}/children/{childId}/sessions/{eventId}`: immutable accepted session receipt.
- `/parents/{parentUid}/children/{childId}/dailyActivity/{YYYY-MM-DD}`: bounded daily counters and per-game/category summaries.
- `/parents/{parentUid}/children/{childId}/gameProgress/{gameId}`: bounded per-game aggregate.

A session receipt should include the event ID, schema version, validated game/category/level, stars, duration, completion timestamp, server accepted timestamp, and a canonical payload digest. It must not include email or child nickname.

Daily and per-game summaries are projections, not deduplication ledgers. The immutable session receipt is the authoritative idempotency record. Do not maintain a growing array of event IDs in daily documents.

All date bucketing must be deterministic and documented. Prefer deriving the UTC date from the validated completion timestamp; do not trust a client-supplied date key.

## 4. Server acceptance and idempotency

Implement a callable Cloud Function (Gen 2) such as `submitLearningSession`. The client sends one event at a time initially; batching is deferred until single-event correctness is proven.

The function must:

1. Require Firebase Authentication and a verified parent identity.
2. Require the authenticated UID to equal `parentUid`; preferably derive the parent UID from auth context rather than accepting it as authority from the client.
3. Validate that the child document exists under that parent.
4. Validate the event schema, supported game ID, category mapping, level range, stars range, duration bounds, and timestamp sanity. Never accept arbitrary client-supplied aggregate values.
5. Canonicalize the validated event and compute a server-side digest.
6. Run one Firestore transaction:
   - Read the deterministic session receipt path.
   - If it exists and the stored digest matches, return an idempotent `already_accepted` result without changing any aggregate.
   - If it exists and the digest differs, reject with an event-ID conflict and do not mutate data.
   - If it does not exist, create the immutable receipt and update the daily and per-game aggregate documents in the same transaction.
7. Return an explicit result: `accepted`, `already_accepted`, or a stable validation/auth error code.

Firestore transaction retries must be safe. All reads must occur before writes in the transaction callback. The function must not send email, emit external side effects, or perform non-transactional mutations inside a transaction callback.

App Check enforcement is a separate required abuse-control layer before production exposure. App Check does not replace Authentication, ownership checks, validation, or Firestore rules.

## 5. Firestore Rules

Keep direct client writes denied for:

- `sessions`
- `dailyActivity`
- `gameProgress`
- any future progress ledger or aggregate path.

Allow an authenticated, verified owner to read only their own progress documents. Cloud Functions use the Admin SDK and therefore must enforce all authorization and validation themselves; Admin SDK access bypasses Firestore Security Rules.

Add emulator tests proving:
- clients cannot create, update, or delete session receipts;
- clients cannot alter daily or game aggregates;
- parent A cannot read parent B's child progress;
- unverified users cannot read progress;
- server acceptance creates a receipt and updates aggregates once;
- duplicate same-payload submission does not increment counts;
- same event ID with changed payload is rejected;
- invalid child ownership, game IDs, categories, stars, duration, and timestamps are rejected.

## 6. Outbox drain and retry policy

Drain only after the registered parent's verified Firebase session has been restored and the child belongs to that parent. Never drain guest events.

Use a single-flight worker per app process. Mark an event `in_flight` transactionally in IndexedDB before sending. On a definitive accepted or already-accepted response, mark it `accepted`; on transient network/server errors, return it to `pending` with bounded exponential backoff and jitter. On permanent validation or ownership errors, mark it `rejected`, retain the event for diagnosis, and show a parent-safe recovery message.

A process crash while `in_flight` must not lose the event: on startup, stale in-flight records return to pending. A client timeout is ambiguous, so retry with the same event ID and exact payload.

Do not delete accepted outbox records immediately. Retain a bounded local receipt/history window (retention policy to be specified) before cleanup. Never purge pending or rejected records automatically without a reviewed recovery policy.

On sign-out, stop scheduling new uploads and ensure no other account can drain the previous parent's events. The outbox is partitioned by parent UID. A different signed-in parent must never submit another parent's queued events.

## 7. Local progress and cloud reconciliation

Local UI progress must be derived from local accepted completions plus pending events. Cloud aggregates are authoritative for cross-device reporting after server acceptance.

Do not overwrite local progress with cloud aggregates while pending events exist. Reconciliation must:
- fetch the cloud aggregate;
- account for local pending events not yet accepted;
- avoid adding already accepted local events twice;
- preserve local-only guest history;
- avoid treating a missing cloud document as proof that local progress should be deleted.

The current `recordGameCompletion` implementation updates local stars, gameProgress, and learningHistory only. It must be refactored to create a stable event and durable outbox entry before any cloud sync is wired. Do not simply call a cloud function after the existing mutation without a durable event ID.

## 8. Observability, privacy, and limits

Log event IDs, stable error codes, function latency, and aggregate write outcomes. Do not log email, child nickname, raw tokens, or full event payloads.

Define explicit bounds before implementation:
- maximum event payload size;
- maximum allowed duration and timestamp skew;
- allowed game/category mapping;
- local outbox retention and maximum storage;
- daily/per-game aggregate field growth;
- retry/backoff ceiling and permanent-error handling.

These are product/security decisions and must be fixed in code and tests, not left as permissive defaults.

## 9. Implementation sequence

1. Introduce a pure event validator/canonicalizer and tests; no behavior change.
2. Add IndexedDB outbox module and browser tests for atomic enqueue, restart recovery, partitioning, and quota failures.
3. Refactor local game completion to generate and persist one stable event ID while preserving current local UI behavior.
4. Add Cloud Function with strict validation and transactional idempotency.
5. Add Functions emulator tests for authorization, duplicate delivery, payload conflict, and aggregate atomicity.
6. Add authenticated outbox drain and retry handling.
7. Add Firestore read-only progress repository and reconciliation tests.
8. Add App Check enforcement and abuse controls after physical-device compatibility validation.
9. Run full CI, emulator suites, Android build, and physical-device tests before considering Gate A.

## 10. Explicit non-goals

This design does not implement story progress sync, beyond-screen activity sync, purchases, billing, account deletion, guest migration, analytics/advertising, or production deployment. Each requires a separate schema and security review.
