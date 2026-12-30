# Guest-to-Registered Account Migration — Implementation Design v1

**Status:** Design baseline for the Technical Foundation branch. This document does not claim that migration is implemented.

## 1. Purpose and non-negotiable safety properties

Allow a parent who has used MontiSprout as a guest to explicitly transfer that guest learning data into their verified Firebase parent account.

The migration must:

- Require a clear, affirmative parental action. Signing in or registering is not consent.
- Never send guest data to Firestore before consent.
- Bind every server operation to `request.auth.uid`; never accept a parent UID from the client as authority.
- Be idempotent across retries, app restarts, duplicate requests, and partial network failures.
- Preserve the original guest data until the server confirms the complete migration and the client verifies the receipt from the server.
- Reject a reused migration ID if its canonical payload digest differs.
- Exclude credentials, Base64 password remnants, mock purchases, mock purchase tokens, and local entitlement records.
- Never merge guest data into another guest or registered parent account.
- Keep the guest snapshot isolated if the signed-in parent declines migration.

## 2. Source data model verified in the current repository

The local store is `localStorage` key `montisprout_db_v2`, schema version 2. Relevant fields:

| Local field | Meaning | Migration treatment |
|---|---|---|
| `guestParentAccount` | Previous guest identity preserved by `setFirebaseParent()` | Use only as a local ownership marker; do not upload its email/credentials |
| `childProfiles[]` | Child profile metadata and local counters | Migrate profiles owned by the guest parent |
| `gameProgress[]` | Per-child/per-game aggregate | Migrate as server-owned aggregate |
| `learningHistory[]` | Individual local learning completions | Migrate with deterministic event IDs and deduplication |
| `beyondScreenCompleted` | Child-keyed offline activity completion timestamps | Migrate only entries belonging to guest children |
| `purchases[]` | Local purchase history, including mock values | Exclude completely |
| `entitlements[]` | Local unlock records, including legacy mock entitlements | Exclude completely |
| `registeredAccounts[]` | Legacy local account registry | Exclude completely |
| password fields | Legacy Base64 remnants may exist in old data | Exclude; never treat Base64 as a password hash |

Important: `setFirebaseParent()` preserves the former guest account in `guestParentAccount`, but guest child IDs and guest-owned records remain in the local arrays. Existing sign-in currently displays a notice only; it does not migrate guest data.

## 3. Ownership and snapshot selection

The client must construct a frozen migration snapshot from records whose `parent_id` exactly equals `guestParentAccount.parent_id`.

- Child profiles: only guest-owned child records.
- Game progress and learning history: only records whose `child_id` is in the selected guest child ID set.
- Beyond-screen records: only keys in that same child ID set.
- Ignore any record that does not meet these ownership checks; report a local validation error rather than widening the selection.
- Do not include registered-parent records, guest identity details, purchases, entitlements, authentication fields, or arbitrary unknown object properties.

Before sending, normalize and validate every field against strict allowlists. Never serialize the entire local database object.

## 4. Cloud data model

All documents remain under the authenticated parent:

- `/parents/{uid}/children/{childId}` — child profile metadata.
- `/parents/{uid}/children/{childId}/sessions/{migrationEventId}` — canonical migrated learning-history events.
- `/parents/{uid}/children/{childId}/gameProgress/{gameId}` — migrated per-game aggregate.
- `/parents/{uid}/children/{childId}/beyondScreen/{activityId}` — migrated offline activity completion.
- `/parents/{uid}/migrationReceipts/{migrationId}` — server-generated receipt.

Guest child IDs may be retained only after strict ID validation and proof that the target ID is not already owned by a different cloud child. If a cloud child with the same ID exists, the server must compare the complete normalized profile and either treat it as the same migrated child or reject the collision. It must never overwrite an existing profile silently.

## 5. Deterministic identifiers and payload digest

- Create one random UUID v4 `migrationId` when the parent explicitly confirms the migration. Persist the pending ID and canonical snapshot locally so a retry uses the same ID and exact payload.
- Derive each migrated session ID deterministically from the migration ID, guest child ID, and original history record ID using SHA-256. Use a lowercase hex digest or another Firestore-safe deterministic ID.
- Canonicalize payloads with stable field ordering before computing a SHA-256 digest.
- The callable derives the parent UID from verified Firebase Auth. A client-supplied UID is forbidden.
- The receipt stores migration ID, payload digest, counts by record type, schema version, and server completion timestamp. Do not store raw passwords, purchase tokens, or the full guest identity.

## 6. Bounded chunks and resumability

Do not submit an unbounded guest database in one callable request.

- Use deterministic chunks with a strict maximum serialized byte size and bounded record counts.
- Each chunk has a stable chunk ID and digest, and its own server receipt beneath the migration receipt or in a dedicated subcollection.
- Repeating an accepted chunk with the same digest returns the prior result without incrementing aggregates again.
- Reusing a chunk ID with a different digest is a permanent conflict.
- A finalization callable verifies that all expected chunks are accepted and the server-computed counts/digests match the manifest before marking the migration receipt `COMPLETED`.
- Partial migration remains resumable. The client must not delete or relabel guest records as migrated until finalization is verified from the server.

The exact batch byte/count limits must be set below Firebase callable and Firestore transaction limits and covered by tests. A migration with zero records is a valid no-op only if the manifest explicitly records zero counts.

## 7. Conflict and merge policy

- Child profile ID collision with different metadata: reject the migration and retain all local data.
- Session ID collision with a different canonical payload digest: reject the migration and retain all local data.
- Existing aggregate with a compatible schema: merge counts only through idempotent migration receipts; do not replace newer cloud values with stale local values.
- Existing aggregate with unknown schema or malformed fields: reject that chunk for manual recovery; do not overwrite.
- Beyond-screen activity already completed in the cloud: keep the earliest valid completion timestamp or apply a documented deterministic rule; never toggle it off.
- Do not migrate purchase or entitlement state under any circumstances.

## 8. Client consent and recovery UX

After verified sign-in and cloud profile loading, if a guest snapshot exists, show a parent-only migration choice:

1. **Transfer guest learning progress** — affirmative consent, followed by a concise summary of child profiles and learning records to be transferred.
2. **Keep guest progress separate** — no cloud writes; guest snapshot remains available locally.
3. **Decide later** — no cloud writes; show the prompt again on a later authenticated session.

The consent screen must be behind the existing Parental Gate before the action can be confirmed. Do not preselect consent. Do not make the “transfer” action look like the only way to continue.

After successful server finalization, the client must call `getDocFromServer()` for the receipt and validate migration ID, digest, completion status, and counts. Only then may it mark the local guest snapshot as migrated. Keep a recoverable local export/backup until a separate, explicit cleanup decision is implemented.

## 9. Authentication and security requirements

- Callable region: `europe-west1`.
- Require Firebase Auth, verified email, and App Check.
- The parent UID comes exclusively from callable auth context.
- Validate all object keys, field types, string lengths, numeric bounds, timestamps, child ownership, and supported locale/category/game IDs on the server.
- Client Firestore writes remain denied for migrated progress and migration receipts.
- All migration writes are server-side transactions or bounded batches with idempotent receipts.
- Rate-limit migration creation and chunk submission per parent to control abuse and cost.
- Do not log child nicknames, learning content, email addresses, full payloads, or other personal data.

## 10. Required tests before implementation can be considered complete

- M-01: no guest snapshot — no prompt and no callable invocation.
- M-02: decline or decide later — zero cloud writes; local guest data byte-for-byte unchanged.
- M-03: affirmative consent — only guest-owned records are included.
- M-04: registered-parent and unrelated-guest records are excluded.
- M-05: Base64 password remnants, mock purchases, tokens, and entitlements are excluded.
- M-06: same migration/chunk ID and same digest is idempotent.
- M-07: same migration/chunk ID with changed payload is rejected.
- M-08: network interruption after server acceptance safely retries without duplicate counts.
- M-09: interruption between chunks resumes from accepted receipts.
- M-10: local snapshot is retained if any chunk or finalization fails.
- M-11: client verifies the final receipt using a server-only read before marking local migration complete.
- M-12: child ID collision with different metadata is rejected without overwrite.
- M-13: event ID collision with different digest is rejected.
- M-14: malformed, oversized, unsupported, or cross-parent records are rejected.
- M-15: Firestore Rules deny direct client writes to migration receipts and migrated progress.

## 11. Implementation sequence

1. Add pure snapshot selection, normalization, deterministic IDs, chunking, and digest utilities with unit tests. No network calls.
2. Add the server-side migration service and callable with transaction-level idempotency.
3. Add emulator tests for rules, duplicate chunks, conflicts, partial retries, and count reconciliation.
4. Add client migration repository that invokes the callable and verifies receipts with server-only reads.
5. Add explicit-consent UX behind the Parental Gate, with translated strings for all supported locales.
6. Add recovery behavior and regression tests; preserve the guest snapshot on every failure path.
7. Run full CI and Android build. Physical Android/App Check verification remains a separate required gate.

## 12. Explicit non-goals

This migration does not implement Google Play Billing, transfer purchases, restore local mock entitlements, merge two registered accounts, delete the guest snapshot automatically, or change the official educational-game roadmap.
