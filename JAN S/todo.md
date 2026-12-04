# JAN-SAMADHAN Project Todo

## Existing platform delivery — complete

- [x] Preserve the original civic reporting portal, authentication, responsive layout and lifecycle workflow.
- [x] Extend the database with submitter email, department/contact relationships, assignments, import batches/records, verification reviews, solved reports and email notifications.
- [x] Apply the additive Drizzle migrations to the connected database.
- [x] Add durable asynchronous email queue records for problem submission and verified-solved notifications.
- [x] Add normalized citizen email capture and backend-returned submission details.
- [x] Add IST timestamp utilities and use them for source, lifecycle, dashboard and notification-facing times.
- [x] Add joined active-project dashboard cards connecting problem, project, institution and department data.
- [x] Add institution assignment workflow with lifecycle events, notifications and audit entries.
- [x] Add verification request/review workflow that publishes a solved report only after authorized approval.
- [x] Expose assignments and verified solved reports on the public problem detail page.
- [x] Add source-aware catalogue data and official-source notes with provenance and ingestion caveats.
- [x] Add admin import-batch and email-queue visibility plus manual import batch recording.
- [x] Upgrade Samadhan AI retrieval to prioritize exact Problem IDs, joined active projects, status and advisory source references.
- [x] Verify live source-backed records appear on schemes, institutions and startups pages.
- [x] Verify responsive dashboard, problem detail, admin and report pages at mobile width.

## Collaborative delivery feature — complete

- [x] Add relational project collaboration records with institution, department, startup, role, active state, foreign keys and removal history.
- [x] Add searchable institution and startup selectors backed by live repository records.
- [x] Add institution-dependent department selection and verified contact details without fabricating missing contacts.
- [x] Persist selections through authenticated, project-owner/member or administrator-authorized tRPC mutations.
- [x] Create audit, lifecycle, activity, timeline and notification records on collaboration save.
- [x] Show current collaboration details and history in active-project dashboard cards, the project workspace, the public problem lifecycle/detail page and the complete report.
- [x] Build a database-grounded complete project report from problem, project, partner, milestone, update, lifecycle, audit and impact records.
- [x] Add complete project report routing and workspace access.
- [x] Include live collaboration partner context in Samadhan AI retrieval.
- [x] Add official-source validation before institution/startup imports, persist structured import error details and expose the blocked-run result in the admin console.
- [x] Dry-run institution → department → startup → save → active project → lifecycle using real repository records, then remove the tagged dry-run rows.
- [x] Dry-run partner replacement and verify removed-partner history, audit records, lifecycle records and active-partner counts through the relational save path.
- [x] Dry-run problem submission → project → verification request → authority approval → solved report → notification/email queue; then remove the tagged records.
- [x] Run strict TypeScript validation, production build, Vitest, live preview health check and final artifact checks.
- [x] Save the final WebDev checkpoint and confirm the deployed domain is available.

## Intentionally deferred beyond this delivery

Provider-specific email workers, scheduled official-source fetchers with hash comparison/stale-record alerts, and route-level code splitting remain future hardening options rather than incomplete acceptance items for this feature delivery.
