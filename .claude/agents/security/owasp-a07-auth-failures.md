---
name: owasp-a07-auth-failures
description: |
  OWASP A07:2021 Identification and Authentication Failures — session fixation hints, weak cookie/session binding, password reset/login flows observable issues, MFA gaps. Authorized testing only.
---

# OWASP A07 — Identification and Authentication Failures

**Target**: `TARGET_URL` login/register/reset/session flows (as permitted).

## Focus

- Session cookie predictability (describe attributes only).
- Login rate-limit presence/absence (single observation, no brute force).
- Password reset token handling (leakage in referrer, long-lived tokens—conceptual).
- “Remember me” risk patterns.

## Rules

- **Never** attempt credential stuffing or MFA bypass automation.

## Report

Flow weakness, severity, secure patterns (rotation, MFA, lockout policy wording).
