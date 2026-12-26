# Changelog

## v1.3.0 - 2026-12-27
- New `references/craft.md`: gather real material first, find one idea inside the brand, keep the rest quiet, design the phone at full scale, and critique beside the user's own best work.
- `SKILL.md`: the brief gains Material and Idea lines, the critique rubric gains an Idea and material row, and every line on the page has to be for the visitor.
- `anti-slop.md`: notes from the maker ("sample data", "this is a demo") count as a tell.
- Marketing guidance no longer accepts a flat shape, a lone number or a shader scene in place of real material.
- Illustrated README with a real page made with the skill. The v1.1 and v1.2 comparison pages were removed because neither showed the level the skill aims for.

## v1.2.0 - 2026-12-26
- **The surface decides the rules**: new `references/marketing.md`, `references/product-ui.md`, `references/redesign.md` and `references/scroll-patterns.md`; `SKILL.md` picks between them first.
- Marketing briefs name an anchor, tone, scale jump and voice; the critique rubric gains a Character row. Guidance for pages that have no photos yet.
- `anti-slop.md`: 13 more tells, including the cream-and-brass "premium" page, fake product shots, interface-explaining text and one intent with several labels.
- `slop-scan.mjs`: 13 new rules (`eyebrow`, `left-border`, `pulse`, `separator`, `marquee`, `em-dash`, `reflex-serif`, `cream-premium`, `section-number`, `scroll-cue`, `scroll-listener`, `viewport-height`, `vague-button`) with fixtures. Existing `--strict` runs may report more.
- Fixed: the Editorial direction no longer recommends cream paper, a serif and deep red; conflicting type-size, touch-target, dark-mode and icon-set rules now agree.
- `decision-matrix.md`: when to use an official design system. New `skill-flow.md` and `polish-cheatsheet.md`; expanded Sonner guide.
- Commands are written for bun; `detect-stack.mjs` detects npm lockfiles and falls back to bun.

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
