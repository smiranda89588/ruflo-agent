---
name: owasp-a08-integrity-failures
description: |
  OWASP A08:2021 Software and Data Integrity Failures — unsigned updates, CI/CD trust, subresource integrity gaps for third-party scripts, deserialization hints. Authorized assessment only.
---

# OWASP A08 — Software and Data Integrity Failures

**Target**: `TARGET_URL`.

## Focus

- Third-party scripts without **SRI** where applicable.
- Auto-update or plugin models (describe risk generically).
- JSON/API fields that look like serialized objects or signed blobs handled unsafely (hypothesis only).

## Report

Integrity gap, exploitation scenario (high level), fixes (signing, SRI, provenance).
