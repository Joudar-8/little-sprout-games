# MontiSprout — Account Deletion Backup-Restore Runbook v1

**Status:** Operational procedure draft; requires infrastructure and legal approval before production use.  
**Applies to:** A Firestore restore that may predate one or more parent-account deletion requests.  
**Critical rule:** Do not reopen application traffic after restoring Firestore until the independent deletion tombstones have been reconciled and every affected parent tree has been purged again.

## Why this procedure is mandatory

The application-level `deletionRequests/{uid}` Firestore document survives the normal recursive deletion of `parents/{uid}`. It does **not** survive restoring an older Firestore backup that predates the deletion request. The independent Cloud Storage tombstone bucket is the recovery authority.

The workflow ledger bucket is mutable and records progress. The tombstone bucket is separate and must be protected by retention/IAM controls. Do not treat the mutable workflow ledger as a substitute for the independent tombstone bucket.

## Preconditions

Before performing a restore, the incident commander must identify:

- The exact Firebase project and Firestore database being restored.
- The backup timestamp and restore point.
- The matching immutable tombstone bucket: `MONTISPROUT_DELETION_TOMBSTONE_BUCKET`.
- The matching mutable workflow ledger bucket: `MONTISPROUT_DELETION_LEDGER_BUCKET`.
- The approved operator identity with least-privilege read access to tombstones and privileged Firestore purge access.
- The approved maintenance mode that blocks sign-in-dependent data operations and all Functions capable of writing parent data.

If the tombstone bucket is unavailable, inaccessible, or cannot be proven to belong to the target environment, **stop**. Do not reopen traffic.

## Restore sequence

1. **Enter maintenance mode.** Block application writes and disable/scale down callable and scheduled writers for the target environment. Do not rely solely on the client UI.
2. **Restore Firestore** to the approved restore point while traffic remains blocked.
3. **Enumerate every object** under `deletion-tombstones/v1/` in the environment's immutable tombstone bucket. Do not enumerate only the mutable workflow ledger.
4. **Validate each tombstone** before acting:
   - JSON parses successfully;
   - schema version is supported;
   - UID matches the object key and the application UID allowlist;
   - request ID is a non-empty opaque ID;
   - reason is `parent_account_deletion`;
   - the object is from the expected environment.
   Any invalid or conflicting object is a stop condition requiring manual incident review. Never silently skip it.
5. **Recreate the Firestore write barrier** at `deletionRequests/{uid}` using the tombstone's canonical request ID. If a document already exists with a different request ID, stop and investigate; do not overwrite the conflict.
6. **Re-run recursive deletion** for `parents/{uid}` for every tombstoned UID. This intentionally removes any account data resurrected by the older backup.
7. **Verify the complete parent tree is absent**, including all nested subcollections. A missing root document alone is insufficient.
8. **Reconcile the mutable workflow ledger** against the immutable tombstone. If a workflow record is missing, reconstruct it from the immutable tombstone using the canonical request ID and a supported state that causes the purge worker to run again. Never mark the account complete merely because the tombstone exists.
9. **Verify Auth state.** If the Auth user still exists, allow the normal deletion worker to remove it after Firestore purge verification. If it is already absent, record that as an idempotent success in the workflow.
10. **Run post-restore checks** for each tombstoned UID: barrier exists, parent tree absent, no progress/migration callable can accept writes, and the workflow is either safely pending retry or terminally completed.
11. **Re-enable scheduled workers**, then re-enable application traffic only after the incident commander signs off on the reconciliation report.

## Required evidence

Keep a restricted operational record containing:

- project/database and restore point;
- tombstone object generation and validated UID/request ID pairs (store only in the restricted incident record);
- count of tombstones enumerated, validated, reconciled, and rejected;
- count of parent trees re-purged and verified absent;
- count of Auth users deleted or already absent;
- unresolved errors and final sign-off.

Do not put child names, learning histories, passwords, authentication tokens, or other child content in this record.

## Failure handling

- Any tombstone parse, identity, schema, environment, or request-ID mismatch: stop reconciliation and keep traffic blocked.
- Any Firestore purge verification failure: keep traffic blocked for the affected environment; retry after diagnosing the cause.
- Any Auth deletion failure: keep the Firestore barrier and independent tombstone in place; leave the workflow pending for the scheduled retry worker.
- Any incomplete reconciliation report: do not reopen traffic.

## Implementation boundary

The repository now contains an injected reconciliation module at `functions/src/deletionRestoreReconciler.js`. It enumerates the `deletion-tombstones/v1/` prefix, validates the full discovered set before destructive operations, restores each Firestore write barrier, re-purges and verifies the parent tree, and recreates a missing mutable workflow record. Its unit tests cover replay ordering, validation-before-side-effects, UID/request-ID conflicts, and failed purge verification.

**This is not yet a production restore tool.** The module is not wired to an operator CLI or a restricted administrative entry point, has not been exercised against a real Cloud Storage bucket, and has no end-to-end restore-fixture test proving pagination, IAM, retention, Firestore restore behavior, and Auth reconciliation together. Operators must not invoke it in production until those controls are implemented and independently reviewed. The runbook remains the required manual control, with traffic blocked until all tombstones are reconciled and evidence is approved.

No production bucket, IAM policy, retention policy, Firebase project, or deployment is created by this document. Retention duration, tombstone privacy, backup overlap, legal basis, and operator permissions require explicit approval.
