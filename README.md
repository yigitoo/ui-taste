<p align="center">
  <img src="assets/hero.png" alt="ui-taste. Crossed out above the name: purple gradient, glow, sparkles, cream and serif, kicker, KPI tiles, badges, fake logos." width="100%">
</p>

<p align="center">
  <b>A skill that teaches your coding agent what to leave out of an interface, and what to commit to.</b>
</p>

<p align="center">
  <a href="https://github.com/yigitoo/ui-taste/releases/latest"><img src="https://img.shields.io/github/v/release/yigitoo/ui-taste?style=flat-square&color=0d3b2c" alt="Latest release"></a>
  <a href="https://github.com/yigitoo/ui-taste/actions/workflows/check.yml"><img src="https://img.shields.io/github/actions/workflow/status/yigitoo/ui-taste/check.yml?branch=main&style=flat-square&label=checks" alt="Checks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0d3b2c?style=flat-square" alt="MIT license"></a>
</p>

<p align="center">
  <a href="#install">Install</a> &nbsp;&nbsp;
  <a href="#before-and-after">Before and after</a> &nbsp;&nbsp;
  <a href="#how-it-works">How it works</a> &nbsp;&nbsp;
  <a href="#the-scanner">Scanner</a> &nbsp;&nbsp;
  <a href="#the-13-libraries">Libraries</a> &nbsp;&nbsp;
  <a href="docs/">Docs</a>
</p>

```bash
npx skills add yigitoo/ui-taste
```

Works with Claude Code, Cursor, Codex and any agent that reads `SKILL.md`. Then ask for UI the way you normally would.

## Before and after

Each pair is the same brief given to the same model, with only the skill version changed. These are the real outputs, with the briefs shortened here. You can [open the HTML](examples/comparison) or read [the full comparison](docs/COMPARISON.md), including what still went wrong.

### A landing page

> "Landing page for a small company that makes a cast-iron pan. We want people to order. Should feel premium."

![Landing page made with v1.1 beside the one made with v1.2](assets/landing.png)

| | v1.1 did this | v1.2 does this instead |
|:-:|---|---|
| **1** | Cream page with a brick-red button, the usual answer to "premium" | Takes near-black and ember from cast iron and heat |
| **2** | Serif headline because it felt upmarket | One wide sans with a voice, used at a real jump in scale |
| **3** | Drew the product, then apologized in a caption | Turned a true fact, 26 cm, into the visual |
| **4** | A line under every spec | One giant number, then a short explanation |

### An app screen

> "Invoices screen for a small-business accounting app. The owner opens it to see who hasn't paid and chase them."

![Invoices screen made with v1.1 beside the one made with v1.2](assets/invoices.png)

| | v1.1 did this | v1.2 does this instead |
|:-:|---|---|
| **1** | Five summary tiles before the work starts | One total, then the list |
| **2** | A badge on all 10 visible rows | A badge on the 5 overdue rows out of 14 |
| **3** | Facts joined with dots: `INV-1042 · Storefront signage` | The invoice number alone |
| **4** | The same total shown twice | Shown once |

### On a phone

![Both pages at 375 pixels wide, v1.1 beside v1.2](assets/phones.png)

### Clean was not enough

![Three versions of the landing page: before, first attempt, shipped](assets/iteration.png)

The first draft of v1.2 removed every cliché and produced the grey page in the middle. So the skill now asks for something positive as well: one anchor people would remember, a tone, a jump in scale and a voice.

## How it works

![Five steps: name the surface, pick a direction, build low, delete, look at it](assets/flow.png)

1. **Name the surface.** [Marketing](skills/ui-taste/references/marketing.md), [product](skills/ui-taste/references/product-ui.md) and [redesign](skills/ui-taste/references/redesign.md) work load different rules, because a landing page and an invoice list fail in opposite ways.
2. **Pick a direction.** The agent writes a short brief and sets [tokens](skills/ui-taste/references/design-system.md) before any component.
3. **Build low.** It uses the simplest layer that solves the problem, from plain CSS up to WebGL, on the libraries your project already has.
4. **Delete.** Text, borders, badges and effects that nobody would miss come out.
5. **Look at it.** It scans the code, takes screenshots and scores them. Anything under 4 out of 5 gets fixed before the agent says it is done.

### Motion has a budget

![Animation length by how often people see it: constant 100 to 200 ms, occasional 200 to 300 ms, rare 300 to 800 ms](assets/motion.png)

The more often someone sees an animation, the shorter it gets. Every animation needs a one-word reason, and reduced motion is respected. [Motion principles](skills/ui-taste/references/motion-principles.md)

## The scanner

`slop-scan` finds the tells a script can find. It has 30 rules and no dependencies, and it never edits your files.

```console
$ node ~/.claude/skills/ui-taste/scripts/slop-scan.mjs src

  src/Hero.tsx:6  [ai-gradient] +3  Purple/indigo gradient
    fix: Use the brand's single accent as a solid color
  src/Hero.tsx:14  [vague-button] +1  Button says "Submit"
    fix: Name the result: "Create invoice", "Send reminder".
```

*Shortened example.* Add `--strict` to fail a CI build, or `--json` to parse the result. A clean scan does not mean a good design: both v1.1 pages above pass the threshold. The [catalog of 44 tells](skills/ui-taste/references/anti-slop.md) explains why each one reads as generic and what to do instead.

<details>
<summary>Allow your brand's exceptions with <code>.slopscanrc.json</code></summary>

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

</details>

## Install

| Where | How |
|---|---|
| Any agent with skills support | `npx skills add yigitoo/ui-taste` |
| Claude Code, all projects | `curl -fsSL https://raw.githubusercontent.com/yigitoo/ui-taste/main/install.sh \| bash` |
| Claude Code, one project | `curl -fsSL https://raw.githubusercontent.com/yigitoo/ui-taste/main/install.sh \| bash -s -- --project` |
| Claude.ai and Claude Desktop | Upload `ui-taste.skill` from the [latest release](https://github.com/yigitoo/ui-taste/releases/latest) in the skill settings |

Cursor, Codex, custom folders and updating: [docs/INSTALL.md](docs/INSTALL.md).

### Try it

- "Build a pricing page with a monthly and yearly toggle. Premium but calm."
- "Our dashboard feels generic. Make it feel like Linear without adding effects."
- "Deslop this settings page."
- "Review the motion on this page. What is slow or unnecessary?"

More in [examples/prompts.md](examples/prompts.md).

## The 13 libraries

ui-taste picks between these and tells the agent how to install them from their official sources. It does not bundle their code.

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

Some have licenses that matter if you sell templates. See [licensing.md](skills/ui-taste/references/licensing.md).

<details>
<summary>What is in the skill folder</summary>

```text
skills/ui-taste/
├── SKILL.md                     # the entry point: priorities, routing, workflow
├── references/                  # loaded only when a task needs them
│   ├── marketing.md             # landing pages and portfolios
│   ├── product-ui.md            # app screens
│   ├── redesign.md              # changing something that exists
│   ├── design-system.md         # tokens and directions
│   ├── anti-slop.md             # tell, why, fix
│   ├── decision-matrix.md       # which library for which need
│   ├── taste.md                 # layout, type, color, states
│   ├── motion-principles.md     # durations, easing, accessibility
│   ├── scroll-patterns.md       # sticky stack, horizontal pan
│   ├── recipes.md               # 15 section blueprints
│   ├── review-checklist.md      # the rubric
│   ├── stack-setup.md           # registries and setup
│   ├── skill-flow.md            # optional companion skills
│   ├── polish-cheatsheet.md     # one-line fixes
│   ├── licensing.md
│   └── libraries/               # one file per library
└── scripts/
    ├── slop-scan.mjs            # the scanner
    ├── detect-stack.mjs         # reads your framework, Tailwind, shadcn base
    ├── setup-registries.mjs     # adds registries to components.json
    └── fetch-sources.sh         # fetches library source to check facts
```

</details>

## Contributing

Seen a tell the skill misses, or a fact that went stale? [Open an issue](https://github.com/yigitoo/ui-taste/issues/new/choose). A screenshot helps most. [CONTRIBUTING.md](CONTRIBUTING.md) covers pull requests, and the [FAQ](docs/FAQ.md) and [philosophy](docs/PHILOSOPHY.md) explain the choices.

If it improves something you ship, a star helps other people find it.

## Credits

Built on the shoulders of the people who made these libraries: Matt Perry (Motion), the GreenSock team & Webflow (GSAP), FormKit (AutoAnimate), shadcn (shadcn/ui), WorkOS & the Radix / Base UI teams, Cal.com & Origin UI (coss), Skyleen / imskyleen (Animate UI), Julien Thibeaut (Motion Primitives), Dillion Verma & the Magic UI team, David Haz (React Bits), Emil Kowalski (Sonner, Vaul) and Paco Coursey (cmdk). Motion principles are informed by Emil Kowalski's writing on animation and by the official skills these projects publish.

Parts of the anti-slop catalog, the scored design critique and the idea of a pattern-based slop scan were inspired by [gstack](https://github.com/garrytan/gstack) by Garry Tan (MIT) - its design, design-review, design-consultation and plan-design-review skills. The ideas are adapted and rewritten in ui-taste's own words; no gstack code is included. See [NOTICE.md](NOTICE.md).

Marketing and redesign guidance draws on [taste-skill](https://github.com/Leonxlnx/taste-skill) (Leonxlnx) and product UI guidance on [deslop-ui](https://github.com/gwevans/skills) (Grant Evans), both MIT. See [NOTICE.md](NOTICE.md).

## License

[MIT](LICENSE) © Yiğit Gümüş. The libraries keep their own licenses.

<details>
<summary>Türkçe</summary>

`ui-taste`, yapay zekâ kod asistanına arayüzde neyi çıkaracağını ve neyi öne çıkaracağını öğreten bir skill. Landing sayfaları, uygulama ekranları ve yeniden tasarım için ayrı kurallar kullanır, 13 kütüphane arasından işe uygun olanı seçer ve sonucu ekran görüntüsüyle denetler.

Kurulum: `npx skills add yigitoo/ui-taste`

</details>
