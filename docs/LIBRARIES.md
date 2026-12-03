# Libraries

Snapshot of every library ui-taste routes to, checked against each repository in **December 2026**. Run `scripts/fetch-sources.sh` to get the current source.

| Library | Repo | Version seen | License | Official agent tooling |
|---|---|---|---|---|
| Motion | motiondivision/motion | 14.14 (stable) | MIT | `npx motion-ai` (skill + MCP), `motion.dev/llms.txt` |
| GSAP | greensock/GSAP | 3.15 | Standard no-charge license (all plugins free) | - |
| AutoAnimate | formkit/auto-animate | 0.11 | MIT | - |
| shadcn/ui | shadcn-ui/ui | CLI 4.24 | MIT | `npx skills add shadcn/ui`, `shadcn mcp init` |
| Radix Primitives | radix-ui/primitives | unified `radix-ui` package | MIT | - |
| coss ui / Origin UI | origin-space/originui | - | MIT | skills in `apps/ui/skills` |
| Animate UI | animate-ui/animate-ui | @animate-ui/react 2.4 | MIT + Commons Clause | `skills/animate-ui` in repo |
| Motion Primitives | ibelick/motion-primitives | beta | MIT | - |
| Magic UI | magicuidesign/magicui | ~80 components | MIT | `skills/magic-ui` in repo, MCP |
| React Bits | DavidHDev/react-bits | 215+ components | MIT + Commons Clause | MCP |
| Sonner | emilkowalski/sonner | 2.0 | MIT | `ask-sonner` skill |
| Vaul | emilkowalski/vaul | 1.1.2 (unmaintained) | MIT | - |
| cmdk | dip/cmdk | 1.1 | MIT | - |

## What changed recently (and what agents often get wrong)

- **shadcn/ui defaults to Base UI** for new projects (July 2026). Radix is fully supported (`-b radix`), React Aria is a third base (`--base aria`). Triggers use `render` on Base UI and `asChild` on Radix.
- **shadcn's `cn`** now comes from the `cn` package; `npx shadcn@latest migrate cn` converts older projects.
- **shadcn toasts**: Base UI projects use the new `toast` component; Radix/React Aria projects keep Sonner.
- **shadcn registries** from the public directory (`@magicui`, `@react-bits`, `@coss`, ...) resolve automatically; any GitHub repo can be a registry.
- **Motion** imports from `motion/react` (not `framer-motion`). v13-v14 added press counts/holds, pinch gestures, keyboard `Reorder`, `scopeMotion`, `AnimateView` for React 19.3 view transitions, and broader hardware acceleration.
- **GSAP** is entirely free including SplitText, MorphSVG, ScrollSmoother and the rest; use `useGSAP()` from `@gsap/react` in React.
- **Origin UI** is now **coss.com/ui** (Cal.com's design system, Base UI). The original Radix collection is preserved as "Origin legacy".
- **Vaul** is unmaintained; shadcn's Base UI drawer doesn't use it.
- **Animate UI v2** ships `@animate-ui/react`: the same primitive APIs with Motion inside, plus a CLI that animates installed shadcn components in place.
- **React Bits** components come in 4 variants (`-JS-CSS`, `-JS-TW`, `-TS-CSS`, `-TS-TW`).

## Overlaps and how ui-taste resolves them

| Effect | Preferred | Alternatives |
|---|---|---|
| Logo marquee | Magic UI `marquee` | Motion Primitives `infinite-slider`, React Bits `LogoLoop` |
| Headline reveal | Motion Primitives `text-effect` | Magic UI `text-animate`, React Bits `SplitText` (GSAP) |
| Animated number | Motion Primitives `animated-number` / `sliding-number` | Magic UI `number-ticker`, React Bits `CountUp` |
| Spotlight card | Magic UI `magic-card` (grids) | React Bits `SpotlightCard` (single) |
| Dock | match the engine already installed | Magic UI / Motion Primitives / React Bits |
| Animated dialogs & menus | Animate UI (whole app) | Motion by hand (one-offs) |

Full matrix: [`skills/ui-taste/references/decision-matrix.md`](../skills/ui-taste/references/decision-matrix.md).
