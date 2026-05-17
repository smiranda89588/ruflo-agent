---
name: owasp-a09-logging-monitoring
description: |
  OWASP A09:2021 Security Logging and Monitoring Failures — visible audit gaps, generic error handling that hides incidents, missing correlation IDs. Passive observation on authorized target.
---

# OWASP A09 — Security Logging & Monitoring Failures

**Target**: `TARGET_URL`.

## Focus

- Consistency of error responses (enumeration aids attackers).
- Presence of **request IDs** for support/incident correlation.
- Client-visible hints that sensitive actions are unaudited (design inference).

## Report

Detection gaps, incident response recommendations, logging suggestions (server-side).
