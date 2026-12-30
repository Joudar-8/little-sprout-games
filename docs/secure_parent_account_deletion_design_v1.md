# MontiSprout — Secure Parent Account Deletion Design v1

**Status:** Design only; not implemented or deployed.  
**Base:** `phase-callable-auth-matrix` at `0541635226a75e548cf7474a8dcaed43ea785192`.  
**Branch:** `phase-account-deletion-design`.  
**Scope:** Registered parent account deletion and all server-held child/learning data. Guest deletion remains local-only.

## 1. Current verified state

- Registered parent deletion is intentionally blocked in `src/parentDashboard.js`; the UI displays the localized `secureDeletionPending` message and returns without deleting anything.
- `firestore.rules` denies client deletion of parent and child documents. This must remain true.
- No deletion callable, scheduled retry worker, tombstone export, or Auth account deletion workflow currently exists in `functions/src/index.js`.
- The existing callable functions are region `europe-west1`, enforce App Check outside the narrowly gated emulator bypass, and require verified parent authentication.
- CI now exercises the callable HTTP protocol for all five existing endpoints, including unauthenticated and unverified-user rejection. This is not deletion coverage.

## 2. Firestore path inventory to purge

The current application code establishes these paths beneath an authenticated parent:

| Path | Contents | Evidence in current code |
|---|---|---|
| `parents/{uid}` | Parent profile | `src/parentRepository.js` |
| `parents/{uid}/children/{childId}` | Child profile | `src/parentRepository.js`, `functions/src/guestMigrationService.js` |
| `parents/{uid}/children/{childId}/sessions/{eventId}` | Accepted learning events | `functions/src/progressService.js`, `functions/src/guestMigrationService.js` |
| `parents/{uid}/children/{childId}/dailyActivity/{date}` | Daily aggregates | Both Functions services |
| `parents/{uid}/children/{childId}/gameProgress/{gameId}` | Per-game aggregates | Both Functions services |
| `parents/{uid}/children/{childId}/beyondScreen/{activityId}` | Offline activity records | `functions/src/guestMigrationService.js` |
| `parents/{uid}/migrationReceipts/{migrationId}` and descendants | Migration manifest, chunks, record ledger | `functions/src/guestMigrationService.js` |
| `parents/{uid}/entitlements/{entitlementId}` | Server-owned entitlement records | Rules reserve this path; no billing implementation yet |
| `parents/{uid}/children/{childId}/storyProgress/{storyId}` | Reserved story progress | Rules reserve this path; no current writer found |

This inventory is based on the current repository code and rules, not a claim that no future service will add more paths. The implementation must include a recursive descendant purge and a test fixture containing every known path. A maintenance checklist must be updated whenever a new parent-scoped collection is introduced.

The migration service receipt root is confirmed as `parents/{uid}/migrationReceipts/{migrationId}`, with `chunks` below the receipt and `records` below the receipt. These are descendants of the parent document and must be included in recursive deletion. Preserve this exact layout unless a separately reviewed migration changes it.

## 3. Required state machine

Deletion is a resumable workflow, not one large best-effort callable.

1. `REQUESTED`: request accepted after all authentication and abuse checks.
2. `TOMBSTONED`: an independently durable deletion tombstone has been written and verified outside the Firestore backup/restore domain.
3. `FIRESTORE_PURGED`: every document and descendant under the parent namespace, including migration receipts/chunks and future child collections, has been recursively deleted and verified absent.
4. `AUTH_PURGED`: Firebase Authentication user record has been deleted after Firestore purge.
5. `COMPLETED`: external tombstone ledger records completion; retry worker no longer needs to process the request.

Every transition must be idempotent and safe to retry. The state record must include an opaque request ID, UID, timestamps, attempt count, last safe error code, and schema version. Never store passwords, raw App Check tokens, reCAPTCHA tokens, or child data in the tombstone.

A daily Gen 2 retry worker must resume every nonterminal request. The worker must not rely solely on a Firestore document that could be rolled back by restoring a backup.

## 4. Independent tombstone and restore safety

A Firestore-only deletion marker is insufficient: restoring an older Firestore backup can resurrect deleted data. The tombstone ledger must therefore be stored in a separately controlled durable system with retention and access controls independent of the Firestore restore operation.

The proposed implementation plan uses a dedicated Cloud Storage tombstone bucket with restrictive IAM, versioning/retention safeguards, and a lifecycle policy aligned to the backup-retention window. This is a proposal only. No bucket, project, IAM role, or paid cloud resource may be created without explicit environment approval.

A restore runbook is mandatory:
- restore the Firestore backup into the intended environment;
- load the independent tombstone ledger;
- block sign-in/data access for tombstoned UIDs;
- re-run recursive purge for each tombstoned UID;
- verify all parent paths are absent;
- only then reopen normal traffic.

The tombstone ledger must be append-only or otherwise protected against accidental removal by the same operator permissions used for ordinary application data.

## 5. Request authorization and abuse protection

The eventual callable must require all of the following:

- Firebase Authentication identity; UID comes only from `request.auth.uid`.
- Verified email and recent reauthentication; enforce `auth_time` no older than 300 seconds.
- App Check enforcement in deployed environments.
- Limited-use App Check token consumption for the Android request path.
- A separate, explicitly designed web deletion path using reCAPTCHA Enterprise if web account deletion is supported.
- Rate limiting and a stable idempotency/request identifier.
- Server-side authorization checks before any destructive operation.

Do not trust a UID, email, child ID, or parent ID supplied in the request body. Do not disable App Check in production. Emulator bypass remains allowed only when both existing emulator-only environment flags are set.

The app must clearly explain that deletion is irreversible, list the data categories to be deleted, and require a final explicit confirmation after recent reauthentication. A password field alone is not consent.

## 6. Server purge algorithm

- Create/verify the external tombstone before deleting Firestore data.
- Mark the UID as deletion-pending in the durable ledger so normal callables reject new writes.
- Use Admin SDK recursive deletion for the parent document tree, or a bounded, paginated explicit traversal if recursive deletion cannot be safely observed and retried.
- Include all nested subcollections; deleting only the parent document is not a purge.
- Purge any migration receipt/chunk roots that are outside `parents/{uid}` but keyed to that UID.
- Verify absence with server-side reads and collection traversal; a missing parent document alone is not proof.
- Delete the Firebase Auth user only after all data roots are verified absent.
- Mark the independent ledger `COMPLETED` last.

The algorithm must be designed for Firestore's transaction/write limits and large accounts. Never attempt an unbounded single transaction. Record progress between bounded batches.

## 7. Required test matrix before enabling the UI

### Authorization
- unauthenticated request rejected;
- unverified email rejected;
- stale `auth_time` rejected;
- wrong or unconsumed App Check token rejected;
- a request body containing another UID cannot delete another account;
- a parent cannot delete another parent's records.

### State machine and retries
- failure before tombstone write;
- failure after tombstone write;
- failure halfway through recursive deletion;
- failure after Firestore purge but before Auth deletion;
- failure after Auth deletion but before completion marker;
- duplicate request returns the same in-progress/completed result;
- scheduled retry resumes each interrupted state;
- concurrent requests do not race or skip a transition.

### Data coverage
- fixture contains parent profile, multiple children, sessions, dailyActivity, gameProgress, beyondScreen, storyProgress, migration receipts, chunks, and record ledger;
- purge leaves no document or nested collection;
- unrelated parent data remains unchanged;
- migration data stored outside the parent tree is also removed;
- no new learning event can be accepted after tombstone creation.

### Backup restoration
- restore an older fixture containing a previously deleted account;
- replay the independent tombstone ledger;
- verify that the account is re-purged and cannot sign in or write data.

### Client behavior
- registered deletion stays disabled until all server and recovery tests pass;
- guest deletion remains local and does not invoke Firebase;
- progress UI distinguishes pending, completed, and retryable failure;
- client clears local registered session/cache only after the server returns a verified terminal result, while preserving a safe retry path if the response is lost.

## 8. Operational and privacy requirements

- Separate development and production projects.
- No production project or external bucket is created during this design step.
- Budget alerts are not hard spending caps; establish operational limits and monitor Functions, Storage, and logging usage.
- Minimize tombstone contents to identifiers and workflow metadata.
- Define retention, data-subject request handling, and legal wording before Gate B.
- Log request IDs and state transitions, not email addresses, child names, or learning histories.
- Ensure support staff cannot casually reverse a completed deletion.

## 9. Implementation sequence

1. Confirm all parent-scoped and UID-keyed data roots by repository-wide code search.
2. Implement a pure, dependency-injected deletion state machine and unit tests.
3. Implement recursive purge adapter and Firestore Emulator fixtures.
4. Implement independent tombstone adapter behind an interface; do not wire cloud credentials into local tests.
5. Add callable authorization, reauthentication freshness, App Check token consumption, and emulator integration tests.
6. Add scheduled retry worker and failure-injection tests.
7. Add restore/re-purge runbook and automated restore fixture test.
8. Add localized client confirmation and pending/completed states.
9. Run full CI and independent security review.
10. Enable registered-account deletion only after all tests and an approved development environment exercise pass.

## 10. Explicit non-goals

This design does not create Firebase resources, deploy Functions, create a Cloud Storage bucket, delete any real account, enable registered-account deletion, change billing, or authorize a production release.
