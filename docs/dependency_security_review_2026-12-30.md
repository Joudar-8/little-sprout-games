# MontiSprout — Dependency Security Review (2026-12-30)

**Reviewed commit:** `7e6d706286486b4f6583109f7a5717da869abbe8`  
**Branch:** `phase-account-deletion-write-barrier`  
**Status:** Open security remediation item; not release-approved.

## Finding

The successful GitHub Actions run `52738896044` executed the repository dependency inventory and reported **4 high-severity production dependency findings, 0 critical, 0 moderate, and 0 low**.

The affected dependency chain in the root application lockfile is:

- `firebase@12.17.1` (direct dependency)
- `@firebase/firestore@4.17.0` (transitive dependency)
- `@grpc/grpc-js@1.9.16` (transitive dependency)

The audit identifies two underlying `@grpc/grpc-js` security advisories affecting versions through `1.13.6`:
- In certain configurations, unauthorized certificates may be treated as authorized by `getAuthContext`.
- Server-side method-handler error messages may be exposed to clients through status messages.

The audit reports affected Firebase/Firestore package entries as well as the underlying gRPC package. These are dependency-path findings, not four unrelated vulnerabilities.

## Available upstream remediation

The audit's fix metadata identifies `firebase@13.5.1` as the available remediation and marks it as a major-version upgrade from the current `12.17.1`.

Firebase's official JavaScript SDK release notes for 13.5.1 state that Cloud Firestore upgraded:
- `@grpc/grpc-js` to `~1.14.7`
- `@grpc/proto-loader` to `^0.8.0`

Reference: https://firebase.google.com/support/release-notes/js

## Required remediation procedure

1. Upgrade the root `firebase` dependency to the supported fixed release (or a later verified release) and regenerate `package-lock.json` with npm. Do not hand-edit transitive lockfile entries.
2. Review the Firebase 13 major-version migration notes and compare the exact public APIs used by this application. Current application imports are limited to Firebase App, Authentication, Firestore, and Functions modular entry points; this is a useful compatibility signal, not proof of compatibility.
3. Run a clean `npm ci`, dependency audit, Vite production build, all Auth/Firestore/Functions emulator suites, offline sync and guest migration tests, Capacitor Android sync, and Android debug build/unit tests.
4. Confirm the lockfile resolves a non-vulnerable `@grpc/grpc-js` version and the dependency audit reports zero high/critical production findings.
5. Keep the upgrade on a feature branch until the complete CI matrix passes. Do not use `npm audit fix --force` as an unreviewed shortcut.

## Release gate impact

This finding remains open and blocks a clean security sign-off. The current successful CI run proves the existing tests and Android debug compilation pass on the audited dependency set; it does **not** make the vulnerable dependency tree acceptable for production.

No production Firebase project, deployment, Play Store release, or production credentials are involved in this review.
