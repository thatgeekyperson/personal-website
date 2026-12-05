# NEXT.md - Active Priorities

## Active Tasks
- (none — pick from backlog)

## Recent Completions
- [x] **Stack & CI Standardization (2026-12-05)**: Upgraded React to `19.3.1` + Vite to `8.4.1`, cleaned up Vite/Vitest native config warnings, and standardized `deploy-optimize.yml` to `v5` actions and `github-actions[bot]` noreply identity.
- [x] **SEO Expansion**: Added static OpenGraph + Twitter card tags to `index.html` with a generated 1200×630 `public/og-image.png` (plan 11). Playbook route rejected: no Lighthouse audit exists for these tags, so a playbook fix would never trigger.
- [x] **Test Hardening**: Added unit tests for `scripts/lighthouse-playbook.js` covering all 8 playbook fixes (`src/test/lighthouse-playbook.test.ts`).
- [x] **Mobile Audit**: Integrated mobile and desktop sequential Lighthouse passes in `deploy-optimize.js`, both gated against thresholds (first CI exercise pending next push).
- [x] **Documentation Hardening**: Consolidated tech stack and pipeline logic into `AGENTS.md`.
- [x] **Pointerization**: Updated `CLAUDE.md` as thin `@AGENTS.md` pointer.
- [x] **Threshold Alignment**: Verified and synchronized Lighthouse thresholds between code and docs.

## Backlog
- [ ] PWA Support (manifest, service worker).
- [ ] Dark mode toggle (Tailwind v4 native support).
