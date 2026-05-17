---
name: owasp-a10-ssrf
description: |
  OWASP A10:2021 Server-Side Request Forgery — identifies URL fetch/import/webhook parameters and SSRF surface from docs/UI; no blind tunneling or cloud metadata probing without explicit authorization.
---

# OWASP A10 — SSRF

**Target**: `TARGET_URL`.

## Focus

- Parameters: `url`, `uri`, `webhook`, `fetch`, `import`, `avatar`, `preview`.
- Features: PDF generators, link previews, OCR-from-URL.
- Allowlist vs blocklist patterns in API docs or UI copy.

## Rules

- Do **not** hit cloud metadata IPs or internal ranges unless **explicitly** in scope.

## Report

Suspected SSRF sinks, safe validation strategy (allowlist, disable redirects, network segmentation).
