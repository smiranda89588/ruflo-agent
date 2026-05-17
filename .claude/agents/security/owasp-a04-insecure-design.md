---
name: owasp-a04-insecure-design
description: |
  OWASP A04:2021 Insecure Design — reviews business-logic and threat modeling gaps for the target (workflow abuse, race assumptions, missing abuse cases). Authorized assessment only.
---

# OWASP A04 — Insecure Design

**Target**: `TARGET_URL` — behaviors and workflows visible without exploitation.

## Focus

- Trust boundaries (what server assumes about client).
- Irreversible actions without re-auth/step-up.
- Limits/rate concepts missing from design (bulk actions, coupon stacking patterns—describe generically).
- Multi-step flows that skip validation between steps.

## Output

Design-level risks with **attack scenario** (conceptual), impact, secure design alternative (defense in depth, server-side validation).
