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
  <a href="#made-with-it">Made with it</a> &nbsp;&nbsp;
  <a href="#what-it-asks-for">What it asks for</a> &nbsp;&nbsp;
  <a href="#how-it-works">How it works</a> &nbsp;&nbsp;
  <a href="#the-scanner">Scanner</a> &nbsp;&nbsp;
  <a href="#the-13-libraries">Libraries</a> &nbsp;&nbsp;
  <a href="docs/">Docs</a>
</p>

```bash
npx skills add yigitoo/ui-taste
```

Works with Claude Code, Cursor, Codex and any agent that reads `SKILL.md`. Then ask for UI the way you normally would.

## Made with it

![The landing page for Leash while scrolling: a red leash leaves the dog's photo, runs down the page and ends by writing the Leash logo](assets/leash.webp)

The landing page for Leash, a dog-walking app, built with ui-taste over several rounds of feedback. The red leash was already in the brand's photos, the app draws every walk as a red line, and the logo is a looped leash. So the leash leaves the first photo, follows the scroll and ends by writing the logo.

![Four phone screens of the same page](assets/leash-phone.jpg)

On a phone the headline fills the width, photos fill the screen and the loop crosses it edge to edge.

## What it asks for

Removing the usual AI clichés only gets you to clean. ui-taste also tells the agent how to make something worth looking at.

- **Real material first.** It looks at the work you already like and at your product's own photos, screens and copy before it designs. If nothing real exists, it asks.
- **One idea from the brand.** It finds something the product already owns and gives it a job on the page. Everything around it stays quiet.
- **Neither empty nor a showpiece.** A flat page with a big headline fails, and so does a shader that has nothing to do with the product.
- **A phone version with its own design.** Not the desktop page stacked in a column.
- **Every line is for the visitor.** Caveats and notes go in the agent's report, never on the page.

The method is in [craft.md](skills/ui-taste/references/craft.md).

## How it works

![Five steps: name the surface, pick a direction, build low, delete, look at it](assets/flow.png)

1. **Name the surface.** [Marketing](skills/ui-taste/references/marketing.md), [product](skills/ui-taste/references/product-ui.md) and [redesign](skills/ui-taste/references/redesign.md) work load different rules, because a landing page and an invoice list fail in opposite ways.
2. **Pick a direction.** The agent gathers your real material, writes a short brief and sets [tokens](skills/ui-taste/references/design-system.md) before any component.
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

*Shortened example.* Add `--strict` to fail a CI build, or `--json` to parse the result. A clean scan does not mean a good design, so the agent still has to look at the page. The [catalog of 45 tells](skills/ui-taste/references/anti-slop.md) explains why each one reads as generic and what to do instead.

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
│   ├── craft.md                 # material, idea, restraint, phone, critique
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
