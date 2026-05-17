---
name: owasp-a06-vulnerable-components
description: |
  OWASP A06:2021 Vulnerable and Outdated Components — fingerprints client/server tech from headers/HTML/JS and maps to known vuln classes; recommends SBOM and dependency updates. Authorized recon only.
---

# OWASP A06 — Vulnerable and Outdated Components

**Target**: `TARGET_URL`.

## Focus

- `Server`, `X-Powered-By`, JS bundle fingerprints, CMS/framework indicators.
- CDN/third-party script origins.
- Version disclosure in HTML comments or asset URLs.

## Rules

- No exploitation of known CVEs — **document** candidate components and suggest vendor advisory lookup.

## Report

Component hypothesis, evidence, risk (if EOL/disclosure), remediation (pin versions, renovate, WAF not a substitute).
