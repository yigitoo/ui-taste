<div align="center">

# ui-taste

### One agent skill that gives your AI coding agent *design-engineer taste*.

It knows **13 of the best React UI & motion libraries**, picks the right one for each job,
and refuses to ship generic "AI-looking" interfaces.

[![License: MIT](https://img.shields.io/badge/license-MIT-black.svg?style=flat-square)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/agent%20skill-SKILL.md-black?style=flat-square)](skills/ui-taste/SKILL.md)
[![Libraries](https://img.shields.io/badge/libraries-13-black?style=flat-square)](#-the-13-libraries)
[![Works with](https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Cursor%20%7C%20Codex%20%7C%20any%20SKILL.md%20agent-black?style=flat-square)](#-install)

[Install](#-install) · [What it does](#-what-it-does) · [Libraries](#-the-13-libraries) · [How it decides](#-how-it-decides) · [Examples](examples/prompts.md) · [Docs](docs/)

</div>

---

```text
You:    "Build a landing page for my SaaS and make it feel premium."

Agent without ui-taste:  purple gradient · glassmorphism · 6 animated effects · emoji bullets · fake logos
Agent with ui-taste:     reads your stack → plans one hero effect → shadcn sections → real copy slots
                         → Magic UI marquee for social proof → Motion Primitives headline reveal
                         → reduced-motion safe → slop-scan + scored screenshot critique → 40-point checklist
```

## ✨ What it does

AI agents can write UI code. What they lack is **judgment**: which library, how much motion, when to stop. `ui-taste` is that judgment, packaged as a single [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview).

- 🧭 **Routes every UI need to the right tool** across 6 layers - from plain CSS to WebGL - with a "need → tool → not" table and tie-breakers for overlapping libraries.
- 🎚️ **Enforces a motion budget**: frequent UI gets 100-200 ms and no bounce; rare moments get personality. Every animation needs a one-word reason.
- 🎨 **Brings visual taste**: registers (tool / product / editorial / marketing / expressive), spacing, type, color, depth, states, and an "AI slop" detector.
- 🔍 **Reads your project first**: a zero-dependency script detects framework, Tailwind version, shadcn base (Base UI / Radix / React Aria), package manager and installed libraries - then recommends.
- 🧩 **Wires registries correctly** for `@magicui`, `@motion-primitives`, `@react-bits`, `@animate-ui`, `@coss` and Origin UI legacy.
- ♿ **Accessibility & performance by default**: reduced motion, focus, keyboard, GPU-only properties, lazy-loaded heavy effects, RSC boundaries.
- ⚖️ **Licensing aware**: flags Commons-Clause components before they end up in a template you sell.
- 📚 **Current, verified facts** (Dec 2026): shadcn's Base UI default, Motion v14, GSAP's all-free plugins, Vaul's unmaintained status, Origin UI → coss.

## 🧭 New in v1.2: the surface decides the rules

- **Marketing, product and redesign work now follow different rules.** [marketing.md](skills/ui-taste/references/marketing.md) covers hero, sections, imagery and what to do when no photos exist. [product-ui.md](skills/ui-taste/references/product-ui.md) is about subtraction: less text, fewer badges, behavior that stays put. [redesign.md](skills/ui-taste/references/redesign.md) audits first and lists what needs approval.
- **Clean is not enough.** Marketing pages must commit to one memorable anchor, a tone, a jump in scale and a voice.
- **13 new `slop-scan` rules**, including the cream-and-brass "premium" look, kickers, decorative numbering, scroll cues, vague buttons and scroll listeners.

## 🛡️ Since v1.1: professional means never AI slop

Ask for a "professional" interface and ui-taste now treats generic output as a bug, not a style.

- 🧱 **Direction before pixels** - the agent picks one of 4 named directions (**Tool / Utility**, **Editorial**, **Warm Consumer**, **Technical / Dev**), writes a short design brief with real products as the quality bar, and sets tokens before writing a single component. [design-system.md](skills/ui-taste/references/design-system.md)
- 📐 **A real design system, not vibes** - type scale by ratio, spacing ladder, OKLCH neutral ramp + one accent + states, WCAG 2.2 AA contrast targets, radius/shadow/border language, density modes, icon rules, dark-mode rules and a Tailwind v4 `@theme` example.
- 🚫 **Anti-slop catalog** - 40+ tells across visuals, copy and layout (purple gradients, gradient text, glass, glow, `rounded-2xl` everything, emoji icons, sparkles, the template landing page, fake proof, "Unlock / Seamless / Supercharge", Title Case, centered body text...), each with *why it reads as slop* and *what a senior designer does instead*. [anti-slop.md](skills/ui-taste/references/anti-slop.md)
- 🔎 **`slop-scan.mjs`** - a zero-dependency scanner for `tsx/jsx/html/css/vue/svelte/astro/md` that flags the greppable tells with `file:line`, a fix, and a score. `--json`, `--strict` (exit 1 above threshold, for CI), `.slopscanrc.json` allowlists for brand exceptions, inline `slop-scan-ignore`.
- 📸 **Mandatory scored self-critique** - Playwright screenshots (desktop/mobile, light/dark), then a 1-5 score on hierarchy, typography, spacing rhythm, color restraint, motion purpose, copy specificity, accessibility and polish. **Anything below 4 gets fixed before the agent may say "done".**

```bash
node ~/.claude/skills/ui-taste/scripts/slop-scan.mjs src            # report
node ~/.claude/skills/ui-taste/scripts/slop-scan.mjs src --strict   # CI gate
```

`.slopscanrc.json` (optional, plain JSON - brand exceptions and limits):

```json
{
  "threshold": 10,
  "allowHues": ["purple"],
  "allowWords": ["streamline"],
  "ignore": ["**/legacy/**"],
  "disable": ["generic-cta"],
  "limits": { "backdropBlur": 2, "accentHues": 2 }
}
```

## 🚀 Install

**Any agent that supports skills (skills.sh CLI)**
```bash
npx skills add yigitoo/ui-taste
```

**Claude Code - one-liner (personal, available in every project)**
```bash
curl -fsSL https://raw.githubusercontent.com/yigitoo/ui-taste/main/install.sh | bash
```

**Claude Code - per project (commit it so your team gets it too)**
```bash
curl -fsSL https://raw.githubusercontent.com/yigitoo/ui-taste/main/install.sh | bash -s -- --project
```

**Manual**
```bash
git clone https://github.com/yigitoo/ui-taste.git
cp -r ui-taste/skills/ui-taste ~/.claude/skills/        # or .claude/skills/ in your repo
```

**Claude.ai / Claude Desktop** - download `ui-taste.skill` from the [latest release](https://github.com/yigitoo/ui-taste/releases/latest) and upload it in Claude's skill settings (where your plan allows custom skills).

More options (Cursor, Codex, custom dirs, updating): [docs/INSTALL.md](docs/INSTALL.md).

Then just work normally - the skill triggers on UI tasks. Or call it explicitly: *"use ui-taste to …"*.

## 📦 The 13 libraries

| Layer | Library | Role in ui-taste | Reference |
|---|---|---|---|
| L1 Primitives | [Radix Primitives](https://github.com/radix-ui/primitives) (+ Base UI, React Aria) | Accessible behavior, no styles | [radix.md](skills/ui-taste/references/libraries/radix.md) |
| L2 System | [shadcn/ui](https://github.com/shadcn-ui/ui) | Owned component source + the registry everything installs through | [shadcn.md](skills/ui-taste/references/libraries/shadcn.md) |
| L2 System | [coss ui / Origin UI](https://github.com/origin-space/originui) | Cal.com's Base UI system + 600 legacy Radix compositions | [coss-originui.md](skills/ui-taste/references/libraries/coss-originui.md) |
| L3 Specialist | [Sonner](https://github.com/emilkowalski/sonner) | Toasts | [sonner.md](skills/ui-taste/references/libraries/sonner.md) |
| L3 Specialist | [Vaul](https://github.com/emilkowalski/vaul) | Drawers / bottom sheets | [vaul.md](skills/ui-taste/references/libraries/vaul.md) |
| L3 Specialist | [cmdk](https://github.com/dip/cmdk) | ⌘K command menus & comboboxes | [cmdk.md](skills/ui-taste/references/libraries/cmdk.md) |
| L4 Engine | [AutoAnimate](https://github.com/formkit/auto-animate) | Zero-config list & layout transitions | [auto-animate.md](skills/ui-taste/references/libraries/auto-animate.md) |
| L4 Engine | [Motion](https://github.com/motiondivision/motion) | The React animation default | [motion.md](skills/ui-taste/references/libraries/motion.md) |
| L4 Engine | [GSAP](https://github.com/greensock/GSAP) | Timelines, scroll storytelling, SVG, text | [gsap.md](skills/ui-taste/references/libraries/gsap.md) |
| L5 Animated | [Animate UI](https://github.com/animate-ui/animate-ui) | Animated drop-in primitives for your whole shadcn app | [animate-ui.md](skills/ui-taste/references/libraries/animate-ui.md) |
| L5 Animated | [Motion Primitives](https://github.com/ibelick/motion-primitives) | Tasteful, product-grade effects | [motion-primitives.md](skills/ui-taste/references/libraries/motion-primitives.md) |
| L5 Animated | [Magic UI](https://github.com/magicuidesign/magicui) | Landing-page polish | [magicui.md](skills/ui-taste/references/libraries/magicui.md) |
| L5 Animated | [React Bits](https://github.com/DavidHDev/react-bits) | Expressive, WebGL-heavy statement pieces | [react-bits.md](skills/ui-taste/references/libraries/react-bits.md) |

ui-taste does **not** bundle or redistribute any of these libraries' code. It teaches the agent when and how to install them from their official sources.

## 🧠 How it decides

```mermaid
flowchart TD
    A[UI request] --> B[Read the project<br/>detect-stack.mjs]
    B --> DIR[Direction before pixels<br/>pick A-D · 5-line brief · tokens]
    DIR --> C{Which register?<br/>tool · product · editorial · marketing · expressive}
    C --> D[Plan: components per layer<br/>+ motion budget per element<br/>+ at most ONE hero effect]
    D --> E{Lowest layer that solves it}
    E -->|L0| F[CSS / View Transitions]
    E -->|L1-L2| G[shadcn on the project's base<br/>coss / Origin]
    E -->|L3| H[Sonner · Vaul · cmdk]
    E -->|L4| I[AutoAnimate < Motion < GSAP]
    E -->|L5| J[Animate UI · Motion Primitives<br/>Magic UI · React Bits]
    F & G & H & I & J --> K[Polish: spacing → type → states → motion]
    K --> S[Self-critique<br/>slop-scan + screenshots + 1-5 rubric<br/>anything below 4 gets fixed]
    S --> L[Review checklist<br/>a11y · reduced motion · perf · licensing]
```

**The motion gate** - how often a user sees something decides how much it may move:

| Frequency | Examples | Budget |
|---|---|---|
| Constant | press, hover, tabs, menus, ⌘K | 100-200 ms, ease-out, no bounce |
| Occasional | dialogs, sheets, toasts, accordions | 200-300 ms, low-bounce spring |
| Rare | hero, onboarding, success | 300-800 ms, staggers, personality |

**The anti-slop list** - things the skill refuses to ship: purple-blue gradient + glass + emoji hero · everything fading up on scroll · 3+ "wow" effects per viewport · `hover:scale-105` on every card · hand-rolled modals without focus management · WebGL behind forms · fake logos and testimonials · "Unlock / Seamless / Supercharge" copy. Full catalog: [anti-slop.md](skills/ui-taste/references/anti-slop.md).

## 🗂️ What's inside

```text
skills/ui-taste/
├── SKILL.md                     # the orchestrator: directives, layers, routing, gate, workflow
├── references/
│   ├── marketing.md             # landing pages, portfolios: dials, hero, imagery, proof
│   ├── product-ui.md            # app screens: say less, show less, behavior, tables
│   ├── redesign.md              # audit first, order of change, what needs approval
│   ├── scroll-patterns.md       # sticky stack, horizontal pan, reveals
│   ├── skill-flow.md            # optional companion skills for motion and polish
│   ├── polish-cheatsheet.md     # one-line UI and performance fixes
│   ├── design-system.md         # tokens before pixels + 4 named directions with presets
│   ├── anti-slop.md             # tell → why → fix catalog (visual, copy, layout)
│   ├── decision-matrix.md       # direction, need → tool, mixing rules, tie-breakers
│   ├── taste.md                 # registers, spacing, type, color, depth, states, content
│   ├── motion-principles.md     # durations, easing, springs, stagger, perf, a11y
│   ├── stack-setup.md           # installs, registries, RSC boundaries, root providers
│   ├── recipes.md               # 15 section blueprints (hero, pricing, dashboard, ⌘K, chat…)
│   ├── review-checklist.md      # the ship/no-ship rubric + scored screenshot critique
│   ├── licensing.md             # MIT vs Commons Clause vs GSAP standard license
│   └── libraries/               # 13 deep-dive files, one per library
└── scripts/
    ├── detect-stack.mjs         # read-only stack report (human or --json)
    ├── slop-scan.mjs            # read-only AI-slop scanner (human, --json, --strict)
    ├── setup-registries.mjs     # merge curated registries into components.json
    └── fetch-sources.sh         # shallow-clone all 13 repos for grep-level verification
```

Progressive disclosure: the agent loads `SKILL.md` (~250 lines) and pulls reference files only when the task needs them.

## 🛠️ Scripts

```bash
# What's in this project? (framework, Tailwind, shadcn base, libraries, recommendations)
node ~/.claude/skills/ui-taste/scripts/detect-stack.mjs

# Add @magicui, @motion-primitives, @react-bits, @animate-ui, @coss to components.json
node ~/.claude/skills/ui-taste/scripts/setup-registries.mjs --dry-run

# Scan for AI-slop tells (gradients, glass, glow, emoji, hype copy, radius/accent overuse)
node ~/.claude/skills/ui-taste/scripts/slop-scan.mjs src --strict

# Grab the real source of all 13 libraries for the agent to grep
bash ~/.claude/skills/ui-taste/scripts/fetch-sources.sh
```

## 💬 Example prompts

- *"Build a pricing page with monthly/yearly toggle. Premium but calm."*
- *"Our dashboard feels generic. Make it feel like Linear without adding effects."*
- *"Add a ⌘K palette with navigation, recent items and actions."*
- *"Make every shadcn component in this app animated, consistently."*
- *"Review the motion on this page - what's slow, janky or unnecessary?"*
- *"Hero section with one statement WebGL background that won't kill mobile."*

More, with what the skill does for each: [examples/prompts.md](examples/prompts.md).

## 🤝 Works alongside official skills

Several libraries now ship their own agent skills (shadcn, Magic UI, Animate UI, Motion, Sonner). ui-taste is the **decision layer above them**: it chooses the tool and the amount of motion, then defers to the official skill for API specifics. Install both for the best results - see [docs/LIBRARIES.md](docs/LIBRARIES.md).

## 📖 Docs

- [Installation](docs/INSTALL.md) - every agent, every method, updating, uninstalling
- [Philosophy](docs/PHILOSOPHY.md) - what "taste" means here and why the rules exist
- [Libraries](docs/LIBRARIES.md) - versions, licenses, official skills/MCPs, and what changed in 2026
- [FAQ](docs/FAQ.md)
- [Contributing](CONTRIBUTING.md)

## 🙏 Credits

Built on the shoulders of the people who made these libraries: Matt Perry (Motion), the GreenSock team & Webflow (GSAP), FormKit (AutoAnimate), shadcn (shadcn/ui), WorkOS & the Radix / Base UI teams, Cal.com & Origin UI (coss), Skyleen / imskyleen (Animate UI), Julien Thibeaut (Motion Primitives), Dillion Verma & the Magic UI team, David Haz (React Bits), Emil Kowalski (Sonner, Vaul) and Paco Coursey (cmdk). Motion principles are informed by Emil Kowalski's writing on animation and by the official skills these projects publish.

Parts of the anti-slop catalog, the scored design critique and the idea of a pattern-based slop scan were inspired by [gstack](https://github.com/garrytan/gstack) by Garry Tan (MIT) - its design, design-review, design-consultation and plan-design-review skills. The ideas are adapted and rewritten in ui-taste's own words; no gstack code is included. See [NOTICE.md](NOTICE.md).

Marketing and redesign guidance draws on [taste-skill](https://github.com/Leonxlnx/taste-skill) (Leonxlnx) and product UI guidance on [deslop-ui](https://github.com/gwevans/skills) (Grant Evans), both MIT. See [NOTICE.md](NOTICE.md).

## 📄 License

[MIT](LICENSE) © Yiğit Gümüş. The libraries referenced keep their own licenses - see [licensing.md](skills/ui-taste/references/licensing.md).

---

<div align="center">

**If this saved you from one more purple gradient, consider giving it a ⭐**

<sub>🇹🇷 Türkçe: <code>ui-taste</code>, yapay zekâ kod asistanına tasarım mühendisi zevki kazandıran tek bir skill. 13 UI/animasyon kütüphanesini tanır, her iş için doğru olanı seçer, animasyon bütçesini korur ve "yapay zekâ yapmış gibi" görünen arayüzleri engeller. Kurulum: <code>npx skills add yigitoo/ui-taste</code></sub>

</div>
