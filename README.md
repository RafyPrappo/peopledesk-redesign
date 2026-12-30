# PeopleDesk Redesign

Interactable redesign prototype for PeopleDesk (Akij Resource). React + Vite + Framer Motion + Lucide. Sample data only.

Pages: Overview (home, 12 module tiles) and Dashboard. Other modules are placeholders pending page-by-page audit.

## Security assumptions

- This prototype holds no secrets, API keys, or real employee data. Sample data only.
- Security headers are set in `vercel.json` (CSP, nosniff, referrer policy, frame denial, permissions policy).
- Real backend must enforce authentication and role-based access control server-side on every endpoint; the frontend must never be trusted for permissions.
- Organisation switching, approvals, and HR/payroll changes must be audit-logged server-side.
- No user input is rendered as raw HTML.

## Backend direction (Arrafy, 31 Dec 2026)
Existing database is Microsoft SQL Server (T-SQL). Do not migrate the database. New frontend/API layer connects to the existing SQL Server: parameterized queries/stored procedures only (no string-built SQL), least-privilege DB login per service, read views for dashboard/reporting, connection pooling, TLS to DB, secrets in vault/env never in repo. Backend changes only where efficiency or security requires: missing indexes, N+1 query fixes, one dashboard summary endpoint, audit-log tables. Schema changes additive and backward compatible so old and new frontends can run side by side during page-by-page rollout.
