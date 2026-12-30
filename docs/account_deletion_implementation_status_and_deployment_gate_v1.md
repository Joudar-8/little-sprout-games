# MontiSprout — Account Deletion Implementation Status and Deployment Gate

**Status:** Source implementation and CI-verified on `phase-account-deletion-appcheck-replay`; not deployed and not enabled in the client.
**Last verified commit:** `1c013831889028858569b9474453f26928a8b4d4`
**CI:** [GitHub Actions run 52725201564](https://github.com/Joudar-8/little-sprout-games/actions/runs/52725201564) — 37 steps passed.
**Scope:** Registered parent deletion only. Guest deletion remains local-only.

## 1. Implemented in source

- Dependency-injected resumable state machine:
  `REQUESTED → TOMBSTONED → FIRESTORE_PURGED → AUTH_PURGED → COMPLETED`.
- Cloud Storage ledger adapter with conditional object creation and generation-checked transitions.
- Separate bucket parameters for the mutable workflow ledger and immutable tombstones. They must be distinct buckets; a retention policy on tombstones must never prevent workflow state updates.
- Recursive Firestore Admin SDK purger using `recursiveDelete`, followed by checks for root and remaining direct child collections.
- Request authorization service requiring a verified parent, an existing parent profile, and `auth_time` no older than 300 seconds.
- Bounded retry worker, with per-account isolation and safe logging.
- Runtime composition of the adapters.
- Callable `requestParentAccountDeletion` in `europe-west1`, with App Check enforcement in deployed environments, limited-use token consumption, and replay guard.
- Scheduled `retryPendingParentAccountDeletions` every 15 minutes UTC.
- Fail-closed behavior when bucket environment variables are missing or refer to the same bucket.
- Emulator integration verifies unauthenticated and unverified callers are rejected and a verified request fails closed when storage is not configured.

## 2. CI evidence versus environment evidence

| Area | Current evidence | Not yet proven |
|---|---|---|
| State machine | Unit tests, including retry/failure injection | Live cloud storage behavior |
| Firestore purge | Firestore Emulator fixtures and tests | Production-sized account purge and restore drill |
| Cloud Storage ledger | Adapter unit tests with fake buckets | Real GCS IAM, retention, generation preconditions |
| Callable auth | Functions Emulator HTTP callable tests | Deployed App Check / Play Integrity token consumption |
| Scheduler | Source configuration and retry-worker tests | Deployed Cloud Scheduler execution |
| Android | Full CI Android Debug APK build | Physical-device App Check and UX |
| Parent UI | Registered deletion remains blocked | No client request flow or completion UX |
| Production | No resources created | No production deployment or legal approval |

A passing CI run does not mean deletion is ready for real accounts.

## 3. Required environment configuration

The Functions runtime expects these environment variables:

- `MONTISPROUT_DELETION_LEDGER_BUCKET`: dedicated mutable workflow-state bucket.
- `MONTISPROUT_DELETION_TOMBSTONE_BUCKET`: separate tombstone bucket with retention safeguards.

Do not set either variable until both buckets have been provisioned and reviewed. Do not use the same bucket for both roles. Neither bucket may be part of the Firestore backup/restore domain.

Before deployment, verify:

1. Development and production Firebase projects are separate.
2. Both buckets are in an approved region and have documented data-residency implications.
3. Runtime service account has only the required object read/create/update/list permissions on the workflow bucket and create/read permissions on the tombstone bucket. It must not be able to delete retained tombstones.
4. Retention and lifecycle settings are tested. The immutable tombstone retention window must exceed the longest backup retention and restore investigation window.
5. The mutable workflow bucket does not have a retention policy that prevents state transitions.
6. Object versioning, soft delete, lifecycle, and retention interactions are explicitly reviewed; do not assume these settings are interchangeable.
7. Cloud Scheduler and Functions deployment permissions are granted to the deployment identity, not to the app client.
8. Budget alerts and monitoring are configured. Alerts are not hard spending caps.
9. App Check is registered for the actual Android app and tested on a physical device before enabling production calls.
10. A restore/re-purge drill has passed against a non-production backup fixture.

## 4. Important remaining engineering gates

### Gate D1 — backend integration and operational hardening

- Verify actual deployed runtime configuration and least-privilege IAM.
- Test real GCS conditional writes, generation-match transitions, tombstone immutability, bounded listing, and retry behavior.
- Add an explicit deletion-pending guard to every data-writing callable, especially `submitLearningSession` and migration callables. Once a durable request/tombstone exists, no new progress or migration writes may be accepted.
- Review concurrency behavior when two scheduled invocations overlap or a request races with a retry worker.
- Confirm Firestore recursiveDelete handles all current and future UID-scoped collections; maintain the path inventory.
- Test recovery when Auth deletion succeeds but the final ledger transition fails.
- Add a restore/re-purge integration drill. A missing parent document alone is not sufficient evidence of deletion.

### Gate D2 — client and user-consent flow

- Keep registered-account deletion UI blocked until D1 passes.
- Add a localized explanation of affected data, irreversibility, expected processing time, and support/recovery route.
- Require recent reauthentication and a separate explicit final consent action.
- Call the callable with Firebase Functions SDK and handle `REQUESTED`, existing pending requests, completed requests, and retryable failures.
- Do not claim completion when the callable only records a request. The client must observe a verified `COMPLETED` state before showing success.
- Define safe local sign-out/cache cleanup after server completion, including lost-response recovery.
- Guest deletion must remain local-only and must not invoke the registered-account endpoint.

### Gate D3 — legal and production release

- Approve privacy notice, retention wording, deletion timeline, and applicable data-subject request handling.
- Complete security review and physical Android testing.
- Run backup restore/re-purge and production-readiness checklist.
- Obtain explicit release approval before deploying production resources or enabling the UI.

## 5. Explicit non-actions

No Firebase project, Cloud Storage bucket, IAM policy, Scheduler job, or deployed Function has been created. No real parent account or child data has been deleted. The client UI remains blocked for registered-account deletion. No production credentials, billing changes, Play Store release, or merge to `master` are authorized by this document.

## 6. Next safe implementation step

Implement and test the deletion-pending write guard across all server-side mutation callables, backed by the independent ledger lookup, before any cloud provisioning or client activation. This closes the race where a parent can continue generating new learning records after requesting deletion.
