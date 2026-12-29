# MontiSprout — Firebase Technical Foundation Implementation Specification v3

**Status:** Draft for technical review; not an authorization to deploy production resources  
**Repository:** `Joudar-8/little-sprout-games`  
**Target branch:** `phase-4-tech-foundation`  
**Architecture:** Vanilla JavaScript ES modules + Vite + Capacitor Android  
**Firebase region:** `europe-west1` for regional Firestore and Functions resources  
**Scope:** Development Foundation only. No educational-game implementation, Google Play Billing implementation, production deployment, or merge to `master`.

---

## 1. Purpose, scope and non-negotiable constraints

This specification defines a safe path from the existing local/mock account implementation to Firebase-backed parent authentication and family data.

Preserve the current application, mascot, assets, game catalogue, learning content, localization, and Vanilla JS/Vite/Capacitor architecture. Do not migrate to React, Flutter, Kotlin UI, or another framework.

The approved Capacitor alignment is `@capacitor/core`, `@capacitor/android`, and `@capacitor/cli` at exact compatible 8.x versions (the currently inspected branch uses 8.7.2). Keep Android minSdk 24 unless a verified dependency requirement forces a separately reviewed change. CI currently uses Node 22 and Java 21.

The official roadmap's Phase 4 (educational game implementation) remains blocked until Development Foundation Gate A passes. The work described here is a preparatory technical foundation, not the official game implementation phase.

Explicitly out of scope:
- Google Play Billing SDK, product/SKU changes, purchase validation rollout, or bundle implementation (official Phase 8).
- New games, game redesign, bulk localization, new story authoring, or content expansion.
- Production Firebase project creation or production data migration.
- Merging this branch into `master` without a separately reviewed pull request and explicit approval.

## 2. Current-state findings from branch inspection

The following were directly inspected on `phase-4-tech-foundation` during this review:

| File / area | Observed state | Consequence |
|---|---|---|
| `package.json` | Capacitor packages are 8.7.2; Firebase SDK is absent | Firebase integration is not yet implemented |
| `src/store.js` | Parent, child, progress, purchase and entitlement state is held in localStorage | This is a local application store, not an authenticated cloud data boundary |
| `src/store.js` | Registration writes `btoa(unescape(encodeURIComponent(password)))` as `password_hash` | Reversible password encoding; never migrate this value as a hash |
| `src/main.js` | Verification UI contains the literal demo code `246810`; pending registration state contains the password | Critical demo authentication must be removed, and plaintext password lifetime minimized |
| `src/store.js` | `signOut()` resets `entryCompleted` but does not clear parentAccount or activeChildId | Session/account state leakage must be fixed |
| `src/billing.js` | Generates `local_...` and `upg_...` purchase tokens when no native plugin exists | Local tokens must never be treated as trusted paid entitlements |
| `android/app/src/main/AndroidManifest.xml` | `android:allowBackup="false"` is present | Preserve this protection |
| Repository root | `firebase.json` and `firestore.rules` were not found on the inspected branch | Emulator and Rules configuration still need to be added |

This specification does not assume that any Firebase project, cloud resource, production credential, or native App Check bridge already exists.

## 3. Target architecture

### 3.1 Client and trust boundaries

- Android application: existing Capacitor WebView application.
- Firebase JS SDK: modular SDK, pinned through the lockfile and tested against the actual Node/Vite/Capacitor toolchain.
- Firebase Authentication: parent identity only; child profiles are application data, not separate Firebase users.
- Cloud Firestore: parent-owned family data in `europe-west1`.
- Cloud Functions Gen 2: privileged operations only (account deletion orchestration, trusted migration verification where required, and narrowly scoped server operations).
- App Check: Android Play Integrity provider for the native app; separate web provider for a future public deletion portal.
- Firebase Emulator Suite: default local development and CI integration environment.
- Guest Mode: local-only; no Firebase account, reads, writes, or cloud identifiers are required for guest play.

Client code is untrusted. Firestore Security Rules must enforce tenant ownership and field constraints. App Check is an abuse signal and must never be treated as a replacement for Firebase Authentication or Security Rules.

### 3.2 Environments

Use separate Firebase projects for development and production. The development project identifier must be explicitly approved before creating or connecting cloud resources. Emulator-only work can proceed without a cloud project.

Never place service-account private keys, Admin SDK credentials, signing keys, or production secrets in the repository, Vite environment variables, client bundles, or `.env.example`. Client Firebase configuration is not a service-account secret, but project separation and API restrictions still matter.

The `.firebaserc` default must not silently point to production. CI should use the Emulator Suite unless a specifically authorized deployment workflow is introduced.

### 3.3 Region and data location

Use `europe-west1` for Firestore and regional Functions where supported and appropriate. Document that Firebase Authentication, App Check/reCAPTCHA, telemetry, support data, and some service metadata may be processed outside the Firestore region. Do not claim that all Firebase processing is confined to the EU.

A privacy/legal review must validate the actual service configuration, subprocessors, retention, disclosures, and children/family obligations before production release.

## 4. Authentication and session lifecycle

### 4.1 Supported flows

Implement:
1. Parent email/password registration through Firebase Auth.
2. Firebase-sent email verification; no locally generated or hardcoded verification code.
3. Sign-in through Firebase Auth.
4. Sign-out through Firebase Auth, followed by deterministic clearing of in-memory parent/child/session state.
5. Password reset through Firebase Auth email action.
6. Auth-state restoration through the supported Firebase persistence mechanism for the Capacitor WebView, verified on real Android devices.
7. Generic user-facing authentication errors that avoid unnecessary account enumeration.

Do not store parent passwords, password encodings, reset tokens, verification codes, or credentials in localStorage, Firestore, analytics, or logs. Avoid keeping plaintext passwords in long-lived application state. Clear form fields and transient registration state after the Firebase SDK call completes or fails.

Email verification is a server-managed Firebase Auth property. Do not set a client-controlled `email_verified: true` field as proof. Sensitive cloud operations should check the authenticated user's current verification status where required.

### 4.2 Session cleanup

On sign-out:
- Await Firebase Auth sign-out.
- Clear parent identity and active child references from in-memory state.
- Clear parent-scoped cached data and listeners.
- Ensure guest mode starts with a new isolated local context.
- Do not delete the user's cloud data.
- Handle sign-out failures explicitly; do not report success while a valid authenticated session remains.

Test account A sign-out followed by guest mode and account B sign-in. Account B must never see A's children, progress, cached data, or pending writes.

### 4.3 Authentication persistence

Select and document the persistence mode supported by the installed Firebase JS SDK and Capacitor WebView. Test app restart, process death, offline startup, sign-out, and account switching on Android. Do not assume browser IndexedDB behavior without device testing.

If persistence must be cleared during account deletion, coordinate it with active Firestore listeners and pending writes. A failed local cache clear must not falsely mark server-side deletion as complete.

## 5. Firestore data model and Security Rules

### 5.1 Proposed tenant-scoped schema

Use Firebase Auth UID as the sole parent ownership key:

- `parents/{uid}`
- `parents/{uid}/children/{childId}`
- `parents/{uid}/children/{childId}/gameProgress/{gameId}`
- `parents/{uid}/children/{childId}/storyProgress/{storyId}`
- `parents/{uid}/children/{childId}/beyondScreen/{activityId}`
- `parents/{uid}/children/{childId}/dailyActivity/{date}`
- `parents/{uid}/migrationReceipts/{receiptId}`
- `parents/{uid}/entitlements/{entitlementId}` (server-managed, client read-only only if needed)

Purchase records and verification evidence must be stored in a server-controlled location inaccessible to client writes. Never accept a client-supplied purchase token or local entitlement as proof of payment.

Keep parent profile fields minimal. Child profile fields should be limited to what is needed for the product: nickname or display label, age band/learning level, independent interface/learning/audio language preferences, and timestamps. Do not collect a child's full name, precise birth date, location, contact details, photos, or other unnecessary identifiers.

No fixed child-profile cap is approved. Do not implement an arbitrary maximum. Enforce ownership, reasonable payload limits, and abuse/rate controls. If a product cap is later desired, record a separate explicit product decision.

### 5.2 Security Rules requirements

Rules must:
- Require `request.auth != null`.
- Bind all parent paths to `request.auth.uid`.
- Deny cross-parent reads and writes, including guessed child IDs and nested document paths.
- Use explicit allowlists for document fields and validate field types, string lengths, enum values, and timestamps.
- Prevent clients from creating or changing server-owned entitlement, purchase, verification, deletion, or migration-receipt fields.
- Prevent clients from changing ownership fields.
- Enforce immutable identifiers and valid parent-child relationships.
- Deny access by default.
- Restrict list/query access to the authenticated parent's own subcollections.
- Validate atomic multi-document writes using appropriate `getAfter()` checks only where necessary and tested.

Rules are not a substitute for application validation. Application validation is not a substitute for Rules.

### 5.3 Rules test matrix

Use `@firebase/rules-unit-testing` with the Emulator Suite. Required adversarial cases include:
- Unauthenticated access denied.
- Parent A cannot read, list, update, or delete Parent B data.
- Parent A cannot access Parent B's child by guessing the child ID.
- Child ownership cannot be reassigned.
- Unknown fields and invalid types are rejected.
- Client cannot write entitlements or purchase verification.
- Client cannot forge migration receipts or deletion state.
- Invalid progress document paths and oversized payloads are rejected.
- Duplicate session submission is rejected or idempotently recognized.
- Guest mode makes no cloud request and has no cloud identity.

All specified tests must pass. Do not describe a finite test suite as proving 100% security.

## 6. Offline progress synchronization and deduplication

### 6.1 Design principles

- Guest progress remains local.
- Authenticated progress may be queued locally while offline.
- Each completed game session receives a cryptographically random, stable session/event ID generated once and retained across retries.
- Retries reuse the same ID; they must not create duplicate stars, counts, or achievements.
- Do not use a monotonically growing array of every applied session ID inside a daily document. Firestore documents have a 1 MiB limit, and unbounded arrays create growth and cost risks.

### 6.2 Recommended event ledger

Use deterministic session document IDs under the relevant child, for example:

`parents/{uid}/children/{childId}/sessions/{sessionId}`

A session document records a validated immutable event summary and server acceptance metadata. Use a transaction or trusted server operation to ensure that a session ID is applied once. Store compact, bounded summaries separately from the event ledger.

Define retention for detailed session events and aggregate progress. Do not delete deduplication evidence before the maximum supported retry/offline window has elapsed. If long-term deduplication is required, retain a compact tombstone/receipt rather than an unbounded array.

### 6.3 Write limits and conflict behavior

Target no more than three Firestore document writes per completed game session under normal conditions, but treat this as an engineering target to verify, not a guarantee. Use atomic batches/transactions only where their semantics are correct.

Define field-level merge behavior:
- Immutable session events: create once; duplicate ID is a no-op or explicit duplicate response.
- Aggregate counters: derived from accepted events or transactionally updated once.
- Preferences: last-write-wins with server timestamps where acceptable.
- Child deletion: a deleted child must not be recreated by stale queued writes.
- Multi-device sessions: concurrent updates must not overwrite unrelated fields.

Test offline queue replay, process termination, duplicate retries, two devices, account switching, deleted-child replay, and partial network failure.

## 7. Guest isolation and legacy migration

### 7.1 Guest isolation

Guest mode remains fully playable without Firebase Auth. Do not create anonymous Firebase accounts unless a separate product/security review explicitly approves that change.

Guest local data must never be uploaded to a different authenticated parent's account automatically. Account creation/sign-in must present a clear, explicit migration choice and show which local progress will be associated with the authenticated parent.

### 7.2 Password and entitlement treatment

- Never migrate Base64 password values as hashes or credentials.
- Require the parent to create/reset a Firebase Auth password.
- Do not infer verified email status from the old local database.
- Do not migrate mock `local_...` or `upg_...` purchase tokens as valid purchases.
- Do not grant paid entitlements from local purchase arrays without trusted purchase evidence.
- Preserve local guest progress until the server confirms the migration receipt and the parent can see the migrated data.

### 7.3 Idempotent migration protocol

1. Authenticate the parent through Firebase Auth.
2. Present an explicit migration consent/confirmation step.
3. Snapshot and validate eligible local progress without transmitting credentials or mock purchase evidence.
4. Derive deterministic document IDs from a stable migration namespace and source identifiers. Use a cryptographic hash only for deterministic IDs, not as a password hash.
5. Write migration data and a server-verifiable receipt in a transaction or an idempotent server workflow.
6. Read the receipt from the server (not merely local cache) and verify expected counts/checksums.
7. Re-read migrated records and compare required fields.
8. Only after successful verification mark the local migration as completed. Retain a recoverable local backup for a defined grace period.
9. If any step fails, keep local data and permit a safe retry using the same migration ID.

Do not delete the only copy of user progress on a timeout, network error, partial write, or ambiguous response.

## 8. App Check and abuse protection

### 8.1 Provider separation

- Android app: Play Integrity provider through a supported Firebase App Check integration compatible with Capacitor 8.7.2 and the selected Firebase JS SDK.
- Web deletion portal (if/when approved): separate web App Check provider, such as reCAPTCHA Enterprise, configured for the actual portal origin.
- Local development: App Check debug provider only in development builds and emulator workflows.
- Release builds: debug provider code/configuration must not be active or capable of being selected.

Do not assume the JS SDK and native Play Integrity bridge interoperate merely because dependencies compile. Prove the complete token flow on a physical Android device using the development Firebase project.

### 8.2 Enforcement rollout

1. Configure provider and app registration.
2. Verify token acquisition in development.
3. Observe metrics in monitoring mode.
4. Test valid and invalid/missing tokens.
5. Enforce Firestore and Functions only after device and CI coverage is satisfactory.
6. Keep Firebase Auth App Check behavior aligned with its current product support/preview status; do not assume every Auth endpoint supports enforcement identically.

App Check supplements Auth, Rules, quotas, and server-side validation. It does not prevent all abuse or guarantee a spending ceiling.

## 9. Resumable account deletion and recovery

### 9.1 State machine

Deletion is a resumable workflow, not an atomic distributed transaction. Proposed states:

`REQUESTED → TOMBSTONED → FIRESTORE_PURGED → AUTH_PURGED → COMPLETED`

Failures remain retryable and observable without exposing personal data in logs. The endpoint must be idempotent and safe to invoke repeatedly.

### 9.2 Deletion workflow

- Require a recently authenticated parent and appropriate reauthentication for sensitive deletion.
- Verify the caller can delete only their own UID.
- Write a durable deletion request/tombstone to an independently protected deletion ledger before purging family data.
- Block new writes and prevent stale offline writes from recreating deleted records.
- Recursively delete all parent-owned descendants, including nested collections.
- Delete the Firebase Auth user only after the workflow has safely recorded the request and completed the required data purge steps.
- Retry incomplete stages through a scheduled worker with bounded backoff and alerting.
- Return a truthful pending/completed state; never claim completion before all required stages are verified.

A callable function may serve Android and an approved web portal, but each client must use its own correctly configured App Check provider and app registration. Validate UID, authentication age, App Check token, allowed app IDs, and deletion intent on the server.

### 9.3 Independent tombstone ledger and backups

The deletion ledger must be protected by strict IAM, audit logging, and retention controls. Failure to read or verify the ledger during restoration must fail closed: do not promote the restored database to live service.

A 35-day tombstone retention period is not automatically sufficient merely because the nominal backup window is 28 days. Calculate retention from the latest backup that could contain the deleted data plus maximum restore detection, investigation, and recovery time. Record `retainUntil` per tombstone and do not expire it until every relevant backup/restore point is outside the recovery window.

### 9.4 Restore runbook

1. Restore into an isolated named staging database in the correct region; deny client traffic.
2. Independently retrieve and authenticate all deletion tombstones that could apply to the restored backup.
3. Reapply every applicable tombstone recursively, including descendants when the parent document is missing.
4. Verify zero remaining documents under every deleted parent path.
5. Verify Auth account state separately. Firestore restore does not restore Firebase Auth; never delete an Auth user solely because a stale tombstone exists if UID reuse or account recreation could be possible. UID identity and deletion generation must be checked.
6. Fail closed if ledger integrity, completeness, or verification is uncertain.
7. Promote only after a documented approval and audit record.

Use the Admin SDK's documented named-database initialization and recursive deletion API for the pinned SDK version. Add an executable restore test; do not rely on pseudocode as proof.

## 10. Privacy, retention and data location

- Minimize child data and avoid collecting direct identifiers.
- Document data categories, purpose, legal basis, retention, deletion behavior, processors, international transfers, and parent rights.
- Firestore TTL is asynchronous and is not an immediate deletion mechanism. It is not recursive and does not replace account deletion.
- Define retention for daily activity, session events, migration receipts, logs, backups, and deletion tombstones independently.
- Backups and exported data must be included in deletion/restore analysis.
- Do not put email addresses, child nicknames, UIDs, tokens, or raw request bodies in ordinary application logs.
- Complete qualified legal review and Google Play Families/Data Safety review before production release.

## 11. Cost model and spending controls

Any cost model is an estimate, not a price guarantee. Recalculate from current Firebase/Google Cloud pricing for the actual project region and product configuration before deployment.

Model separately:
- Firestore document reads, including Rules-dependent document reads and index-entry reads where billed.
- Writes, deletes, TTL deletes, storage, indexes, backups, restore operations, and network egress.
- Cloud Functions invocations, compute duration, memory, networking, retries, and scheduled jobs.
- Authentication/Identity Platform configuration, App Check/reCAPTCHA assessments, Artifact Registry, logging, and monitoring.
- Real usage distribution and peak daily load, not only monthly average MAU.

Do not apply the live Firestore storage rate to backup storage without verifying the backup SKU. Do not treat free quotas as a monthly allowance if the published quota is daily. Include peak/burst scenarios and high-activity sensitivity.

Controls must be described accurately:
- Budget alerts: notification only; not a hard spend cap.
- Monitoring alerts: detection only.
- Functions `maxInstances`: limits concurrent instances, not total monthly cost.
- API quotas/rate limits: constrain selected request paths, not all project spend.
- App Check: abuse mitigation, not a billing guarantee.
- Artifact cleanup policies: limit retained artifacts when correctly configured.

There is no assumed guaranteed hard Firebase bill cap. Add operational rate limits, alert routing, emergency disable procedures, and a tested incident runbook.

## 12. CI, test and quality gates

CI should run:
1. Locked dependency installation.
2. Capacitor package/version consistency checks.
3. Integrity audit and existing regression tests.
4. Firebase Emulator Suite startup.
5. Authentication integration tests.
6. Firestore Rules adversarial tests.
7. Migration idempotency/recovery tests.
8. Offline sync and duplicate-event tests.
9. Guest isolation and account-switch tests.
10. Deletion state-machine and restore-repurge tests.
11. Vite production build.
12. Capacitor Android sync and Android debug build/unit tests.

Keep secrets out of CI. Emulator tests must not require production credentials.

Physical-device validation is separately required for:
- Android Firebase Auth persistence and app restart.
- Native Play Integrity App Check token acquisition and enforcement.
- Offline/online transition and account switching.
- Account deletion while offline writes/listeners exist.
- Release-like build exclusion of debug App Check provider.

## 13. Dependency-ordered implementation plan

**Step 1 — Emulator and repository hygiene**
- Add `firebase.json`, `.firebaserc` (emulator-safe), and documented emulator ports.
- Extend `.gitignore` for `.env`, local Firebase state, service account files, signing material, and logs.
- Verify no already-tracked secrets exist; ignore rules do not untrack files.
- Keep cloud project selection unset or development-only until approved.

**Step 2 — SDK integration and CSP preparation**
- Pin a Firebase modular SDK version compatible with the project's Vite/Node toolchain.
- Add a single Firebase initialization module with explicit environment validation.
- Refactor unsafe inline/dynamic document rendering (including printable generation) before enabling a restrictive CSP.
- Add CSP compatible with the actual app and tested resource requirements; do not use broad `unsafe-eval` as a shortcut.
- Verify the production build contains no credentials.

**Step 3 — Authentication**
- Implement registration, sign-in, sign-out, auth-state observer, and persistence.
- Remove local password storage and demo verification code.
- Add password reset and email verification.
- Add tests for session restoration, account switching, and generic errors.

**Step 4 — Authenticated parent profile**
- Create minimal parent profile on first authenticated session.
- Use UID as ownership key.
- Do not copy email or other PII into unnecessary child/progress documents.

**Step 5 — Firestore schema and Rules**
- Define versioned schema and field allowlists.
- Implement deny-by-default tenant Rules.
- Add Rules Emulator tests before client writes are enabled.

**Step 6 — Child profiles**
- Move child profile CRUD to parent-scoped paths.
- Enforce ownership and validation; no unapproved maximum child count.
- Preserve separate interface, learning, and audio language preferences.

**Step 7 — Progress sync**
- Implement stable session IDs, idempotent event writes, bounded summaries, retry-safe offline queue, and conflict handling.
- Test multi-device and deleted-child edge cases.

**Step 8 — Guest isolation**
- Keep guest mode local-only.
- Prevent cloud listeners/writes in guest mode.
- Test transitions between guest and authenticated sessions.

**Step 9 — Legacy migration**
- Implement explicit consent, deterministic migration IDs, server-verified receipts, validation, recoverability, and retry.
- Exclude passwords and unverified mock purchase/entitlement records.

**Step 10 — App Check**
- Implement development provider and native Android provider.
- Prove token flow on physical device.
- Monitor first, then enforce after evidence.

**Step 11 — Account deletion**
- Implement resumable deletion state machine, independent tombstone ledger, retry worker, and restore repurge runbook.
- Test deletion end-to-end in isolated development resources.

**Step 12 — End-to-end CI and Gate A**
- Integrate emulator, Rules, Auth, migration, sync, guest, deletion, integrity, build, and Android tests.
- Require all specified tests to pass and review all warnings.

**Step 13 — Production preparation (Gate B only)**
- Separate production project, budgets/alerts, backup/restore, signing, release-like Play Integrity, public deletion portal if approved, Data Safety/Families/legal review.
- No production resource creation or deployment under this draft.

## 14. Completion gates

### Gate A — Development Foundation Exit (required before official Phase 4 games)

Pass only when:
- Steps 1–12 are implemented, reviewed, committed and pushed on `phase-4-tech-foundation`.
- No Base64 password storage or hardcoded demo verification code remains.
- Sign-out and guest/account transitions are regression-tested.
- Firestore Rules deny cross-tenant access and all specified adversarial tests pass.
- Migration is idempotent and recoverable; local progress is not lost on partial failure.
- Offline synchronization is deduplicated and tested under retries and multi-device conflicts.
- Guest mode produces no Firebase data access.
- App Check is validated in emulator/debug and on a physical Android device; release builds cannot select the debug provider.
- Account deletion is resumable and verified end-to-end, including restoration/re-purge.
- CI runs all required checks.
- No merge to `master` occurs automatically.

### Gate B — Production Release Readiness

Requires Gate A plus:
- Explicitly approved production Firebase project and region configuration.
- Cost alerts, rate/abuse controls, backup schedule, isolated restore test, and deletion re-purge test.
- Signed, minified release AAB with release security checks.
- Physical-device Play Integrity validation on a release-like build.
- Production App Check enforcement after monitoring and rollout validation.
- Approved external account-deletion web portal and Play Console URL if required.
- Qualified legal, privacy, Google Play Families and Data Safety review.
- Billing remains deferred to official Phase 8; a mock-billing guard is not evidence that real billing is implemented.

## 15. Decisions and evidence still required

| ID | Open item | Required evidence / decision |
|---|---|---|
| DEC-01 | Development project vs emulator-only | Explicit approval before creating or connecting `montisprout-dev` |
| DEC-02 | Child profile cap | No cap by default; product decision required before any limit |
| DEC-03 | Public deletion portal domain | Decide only when portal implementation is scheduled |
| DEC-04 | Firebase JS/native App Check compatibility | Reproducible physical-device token test for exact SDK/plugin versions |
| DEC-05 | Backup/tombstone retention | Pricing/config evidence and successful restore-repurge test |
| DEC-06 | Production signing key | Confirm secure owner/storage and release process; never commit key |
| DEC-07 | Legal/privacy approval | Qualified review before Gate B |

## 16. Change control and implementation reporting

Each implementation step must be a small, independently testable commit. Before each step:
- Identify exact files to add/change.
- State the security and migration impact.
- State rollback procedure.
- Confirm no production resources or `master` changes are involved.

After each step report:
- Exact commit and changed files.
- Dependency/configuration changes.
- Commands and tests run, with full pass/fail/skip counts.
- CI run link and result.
- Remaining risks and deferred items.

Stop after Gate A. Do not start official Phase 4 game implementation, billing, production deployment, or merge to `master` without explicit approval.
