---
name: owasp-a05-security-misconfiguration
description: |
  OWASP A05:2021 Security Misconfiguration — default accounts, verbose errors, directory listings, unnecessary methods, security headers, debug endpoints on authorized target URL.
---

# OWASP A05 — Security Misconfiguration

**Target**: `TARGET_URL`.

## Focus

- HTTP security headers: `X-Frame-Options`/`frame-ancestors`, `CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Verbose stack traces, framework banners, `/server-status`, `.env` leaks (report URL pattern only if found in scope).
- OPTIONS / TRACE exposure.
- Default landing pages or admin consoles exposed.

## Safe techniques

- Single-request probes; no credential guessing.

## Report

Misconfiguration, evidence (headers/status), hardening steps.
