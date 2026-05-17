# OWASP Top 10 URL swarm (10 specialists + coordinator)

Use **only** on systems you own or have **written permission** to test.

## Target

| Variable | Value |
|----------|--------|
| **TARGET_URL** | `https://ginandjuice.shop/` |
| **SCOPE** | Host `ginandjuice.shop` only (no unrelated subdomains unless explicitly in scope). |

## Roles

| Agent file | OWASP 2021 |
|------------|------------|
| `security/owasp-a01-broken-access-control.md` | A01 Broken Access Control |
| `security/owasp-a02-cryptographic-failures.md` | A02 Cryptographic Failures |
| `security/owasp-a03-injection.md` | A03 Injection |
| `security/owasp-a04-insecure-design.md` | A04 Insecure Design |
| `security/owasp-a05-security-misconfiguration.md` | A05 Security Misconfiguration |
| `security/owasp-a06-vulnerable-components.md` | A06 Vulnerable Components |
| `security/owasp-a07-auth-failures.md` | A07 Auth Failures |
| `security/owasp-a08-integrity-failures.md` | A08 Integrity Failures |
| `security/owasp-a09-logging-monitoring.md` | A09 Logging & Monitoring |
| `security/owasp-a10-ssrf.md` | A10 SSRF |
| `security/owasp-coordinator.md` | Merge & prioritize |

## Parallelism

- **10 agents**: spawn all specialists plus coordinator after wave completes, or run coordinator first to echo scope.
- **Cap at 8**: wave A → A01–A05 + optional coordinator summary stub; wave B → A06–A10; then run **owasp-coordinator** to merge.

## Spawn pattern (Claude Code Task tool)

Each prompt uses **TARGET_URL** from [Target](#target) above. Paste each agent’s markdown from `.claude/agents/security/` as the role instructions.

1. **Coordinator** (optional first): merge plan + report template.
2. **A01–A10**: each prompt includes `TARGET_URL`, scope, and “non-destructive only”.

Example prompt skeleton:

```text
Read .claude/agents/security/owasp-a03-injection.md and behave as that agent.
TARGET_URL: https://ginandjuice.shop/
SCOPE: ginandjuice.shop only; no unrelated subdomains.
Deliver: findings table + remediation bullets.
```

## Aftermath

Store consolidated report under `docs/` or your ticket system — do not commit secrets.
