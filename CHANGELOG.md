# Changelog

## v1.1.0 - 2026-12-04
- **Never AI slop**: a "professional" request now goes through direction -> brief -> tokens -> build -> scored critique.
- New `references/design-system.md`: type scale by ratio (sizes, line heights, tracking, measure), spacing ladder, OKLCH neutral ramp + one accent + states, WCAG 2.2 AA contrast targets, radius/shadow/border strategies, density modes, iconography and dark-mode rules, Tailwind v4 `@theme` example, and 4 named directions with token presets (Tool / Utility, Editorial, Warm Consumer, Technical / Dev).
- New `references/anti-slop.md`: tell -> why it reads as slop -> what a senior designer does instead, across visual, copy and layout tells, plus a 30-second self-test.
- New `scripts/slop-scan.mjs`: zero-dependency, read-only scanner (tsx/jsx/html/css/scss/vue/svelte/astro/md/mdx) for purple gradients, gradient text, glass/glow/shadow-2xl/rounded-3xl overuse, emoji, sparkles icons, hype copy, exclamation marks, Title Case, generic CTAs, placeholder copy, accent-hue count and scroll-reveal/hover-scale overuse. `file:line` findings with fixes and a score; `--json`, `--strict`, `--threshold`, `.slopscanrc.json` (allowHues, allowWords, ignore, disable, limits, extensions) and inline `slop-scan-ignore` comments.
- `SKILL.md`: prime directive 6, "Direction before pixels" step with a 5-line design brief, and a mandatory self-critique pass (slop-scan + Playwright screenshots + 8-dimension 1-5 rubric; anything below 4 must be fixed).
- `review-checklist.md`: direction & system and anti-slop sections, Playwright screenshot sketch, scored rubric. `decision-matrix.md`: visual direction table before library choice.
- Tests for the scanner (`tests/slop-scan.test.mjs`, `node:test`, fixtures for slop / clean / brand-allowlist); CI runs them and `node --check`s the new script.
- Credits: anti-slop and critique ideas adapted from gstack (Garry Tan, MIT); see `NOTICE.md`.

## v1.0.0 - 2026-12-04
- First release.
- `SKILL.md` orchestrator: prime directives, 6-layer model, fast routing table, motion gate, taste rules, workflow, install cheat sheet, anti-slop list.
- References: decision matrix, taste, motion principles, stack setup, 15 recipes, review checklist, licensing.
- 13 library deep dives: Motion, GSAP, AutoAnimate, shadcn/ui, Radix (+ Base UI, React Aria), coss ui / Origin UI, Animate UI, Motion Primitives, Magic UI, React Bits, Sonner, Vaul, cmdk - verified against source (Dec 2026).
- Scripts: `detect-stack.mjs`, `setup-registries.mjs`, `fetch-sources.sh`.
- `install.sh` for Claude Code (personal / project / custom dir).
