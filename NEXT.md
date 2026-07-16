# NEXT.md - Active Priorities

## Active Tasks
- (none — pick from backlog)

## Recent Completions
- [x] **SEO Expansion**: Added static OpenGraph + Twitter card tags to `index.html` with a generated 1200×630 `public/og-image.png` (plan 11). Playbook route rejected: no Lighthouse audit exists for these tags, so a playbook fix would never trigger.
- [x] **Test Hardening**: Added unit tests for `scripts/lighthouse-playbook.js` covering all 8 playbook fixes (`src/test/lighthouse-playbook.test.ts`).
- [x] **Mobile Audit**: Integrated mobile and desktop sequential Lighthouse passes in `deploy-optimize.js`, both gated against thresholds (first CI exercise pending next push).
- [x] **Documentation Hardening**: Consolidated tech stack and pipeline logic into `AGENT.md`.
- [x] **Pointerization**: Updated `GEMINI.md` and `CLAUDE.md` as thin pointers.
- [x] **Threshold Alignment**: Verified and synchronized Lighthouse thresholds between code and docs.

## Backlog
- [ ] PWA Support (manifest, service worker).
- [ ] Dark mode toggle (Tailwind v4 native support).
