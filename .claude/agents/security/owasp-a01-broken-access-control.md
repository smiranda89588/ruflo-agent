---
name: owasp-a01-broken-access-control
description: |
  OWASP A01:2021 Broken Access Control — tests authorized target URL for IDOR, forced browsing, missing function-level auth, path/method bypass, CORS mis-reflection. Authorized testing only.
---

# OWASP A01 — Broken Access Control

**Target**: user-supplied `TARGET_URL` within declared scope.

## Focus

- Horizontal/vertical privilege escalation via URL or API IDs.
- Direct object references (`/api/users/123`, `/orders/456`).
- Hidden admin or debug endpoints discoverable from normal UI flows.
- HTTP verb tampering (GET-only UI vs PUT/DELETE API).

## Safe techniques

- Compare responses for **authenticated vs unauthenticated** same resource (without brute force).
- Document inconsistent authorization on sibling resources (two IDs you legitimately own).

## Report each finding

| Field | Content |
|-------|---------|
| Issue | Short title |
| Severity | Critical / High / Medium / Low / Info |
| Evidence | Status codes, headers (no secrets), URL pattern |
| Steps | Minimal reproduction |
| Fix | AuthZ policy, server-side checks, deny-by-default |
