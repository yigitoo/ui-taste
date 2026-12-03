# FAQ

**Does ui-taste install all 13 libraries into my project?**
No. It installs only what a task needs, from official sources, using your package manager. Most tasks touch 1-3 libraries.

**I use Vue / Svelte / plain HTML. Does it help?**
The taste, motion and review guidance is framework-agnostic. Motion (`motion-v`), GSAP and AutoAnimate work outside React; the component libraries are React-only. Animate UI also supports Vue (reka-ui).

**Will it fight my existing design system?**
No - rule #5 is "the user's system is the source of truth". It reads your tokens and components first and only falls back to its defaults when none exist.

**Isn't one skill for 13 libraries too big for context?**
`SKILL.md` is short; everything else is loaded on demand (progressive disclosure). A typical task reads SKILL.md plus 1-3 reference files.

**Can I use it in a commercial product?**
ui-taste is MIT. The libraries keep their own licenses: everything is fine for apps and client work; React Bits and Animate UI (Commons Clause) can't be resold as components, e.g. in a paid UI kit. See [licensing.md](../skills/ui-taste/references/licensing.md).

**How does it relate to the official shadcn / Motion / Magic UI / Animate UI skills?**
They're complementary. ui-taste decides which library and how much motion; the official skills know their own API best. Install both.

**The facts look outdated.**
Open an issue or PR - see [CONTRIBUTING.md](../CONTRIBUTING.md). Meanwhile the agent can run `scripts/fetch-sources.sh` and verify against current source.

**Why not Aceternity / Tailwind UI / Mantine / ...?**
This release covers a curated 13 that compose well on top of shadcn. More libraries can be added as reference files without changing the core skill - PRs welcome.
