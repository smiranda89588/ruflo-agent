---
name: owasp-a03-injection
description: |
  OWASP A03:2021 Injection — maps inputs (forms, query, JSON APIs, headers) and reports injection classes (SQLi, XSS, command, LDAP, template). Uses only safe, minimal payloads on authorized targets.
---

# OWASP A03 — Injection

**Target**: `TARGET_URL` — all observable inputs.

## Focus

- Reflective XSS indicators (encoded vs raw reflection in HTML/JS context).
- SQL/NoSQL error messages or timing anomalies (document only if safely observable).
- Command/OS injection sinks (search, export, admin tools).
- Template injection markers if applicable.

## Rules

- **No aggressive fuzzing** or large payload dictionaries.
- Use **benign** probes (e.g. unique marker strings) only with authorization.

## Report

Input vector, sink type hypothesis, evidence snippet (sanitized), remediation (parameterization, CSP, output encoding).
