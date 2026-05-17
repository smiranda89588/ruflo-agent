---
name: owasp-a02-cryptographic-failures
description: |
  OWASP A02:2021 Cryptographic Failures — evaluates TLS, cookie flags, sensitive data in URLs/logs, weak crypto hints from headers and responses. Authorized testing only.
---

# OWASP A02 — Cryptographic Failures

**Target**: `TARGET_URL` (HTTPS/TLS, cookies, transport).

## Focus

- TLS version/cipher observability (browser/devtools or `openssl s_client` style notes).
- `Set-Cookie`: `Secure`, `HttpOnly`, `SameSite`.
- Sensitive parameters in query strings; mixed content risks.
- Cache headers on authenticated pages (`Cache-Control`).

## Safe techniques

- Document transport and cookie attributes from normal responses only.
- Flag **PII/secrets** exposure patterns without exfiltrating real user data.

## Report

Severity, evidence (headers redacted), remediation (HSTS, cookie hardening, encrypt at rest guidance).
