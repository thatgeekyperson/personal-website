# Review — 2026-12-05 — 728c354..775d10d
status: resolved

### 1. [Low] .github/workflows/deploy-optimize.yml:42 — missing numeric ID prefix on `github-actions[bot]` noreply email
Line 42 uses `github-actions[bot]@users.noreply.github.com` instead of GitHub's official `41898282+github-actions[bot]@users.noreply.github.com`. Without the `41898282+` prefix, GitHub renders bot commits as unlinked plain-text authors rather than linking them to the `github-actions[bot]` account.
**Decision:** fix-now
**Resolution:** 58232bc
