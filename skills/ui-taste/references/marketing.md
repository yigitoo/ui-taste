# Marketing surfaces

Landing pages, portfolios, launch and pricing pages, about pages. For app screens use `product-ui.md` instead.

A marketing page is read in seconds. Its job is one argument and one action. Set the dials, plan the sections, then build.

## 1. Dials

Set three numbers in the brief. They settle layout, motion and spacing questions before they come up.

| Page | Variance | Motion | Density |
|---|---|---|---|
| SaaS landing | 6 | 5 | 4 |
| Premium consumer | 7 | 5 | 3 |
| Agency / creative portfolio | 9 | 8 | 3 |
| Developer portfolio or tool | 6 | 4 | 4 |
| Editorial / blog | 5 | 3 | 3 |
| Public sector, regulated, trust-first | 3 | 2 | 5 |

- **Variance** 1-3: symmetric grid. 4-7: offset, left-aligned, mixed image ratios. 8-10: fractional columns, large empty zones. Below 768 px every level collapses to one column.
- **Motion** 1-3: hover and press only. 4-7: one hero entrance plus state transitions. 8-10: scroll-driven sequences (`scroll-patterns.md`). If you cannot ship the motion working, lower the dial.
- **Density** 1-3: section padding 96-160 px. 4-7: 64-96 px. 8-10: tight, hairlines instead of cards.

The user's words move the dials: "calm", "minimal" lower motion and density; "wild", "Awwwards" raise variance and motion.

## 2. Plan sections before code

Write the section list as `question the visitor has -> evidence that answers it -> layout family`. Drop any section without evidence.

- Each layout family (split, full-width, grid, list, quote, gallery, comparison) appears once; image + text splits at most twice, never three in a row.
- One idea per section: headline up to 8 words, up to 25 words of support, one visual or one action.
- Headline and support stack vertically. A small paragraph floating at the far right of a big headline is a template tell.
- One theme for the whole page. Tinted sections are fine; a section that flips light/dark is not.
- One accent and one radius rule from the nav to the footer.

## 3. Hero

The hero is one moment: headline, one supporting sentence, actions, one real visual.

| Part | Contract |
|---|---|
| Headline | 2 lines at desktop, 3 at most on a phone. `text-4xl md:text-5xl lg:text-6xl` is the normal range; larger only for 3-5 words |
| Support | One sentence, up to 20 words |
| Actions | One primary, at most one secondary. Labels of 1-3 words that stay on one line |
| Visual | The product itself, visible without scrolling; without photos, the anchor from section 4 |
| Fit | Everything above fits 1440x900 and a 14-inch laptop. Top padding up to 96 px. Use `min-h-[100dvh]`, not `h-screen` |

When the page sells one product, its price belongs in the hero next to the action. Logos, ratings, plan teasers, feature bullets and avatar rows go in the sections below. A later section may repeat a hero fact only to add to it. Use a left-aligned or split hero when variance is above 4; center it when the message itself is the design.

Navigation: one line at 1024 px, 64-72 px tall. Test the longest language you ship.

## 4. Visuals

A landing page without images is unfinished. In order:

1. The client's own photos and screenshots.
2. An image-generation tool, if this session has one. Match aspect ratio and lighting across the page.
3. Licensed photography, or `https://picsum.photos/seed/<describes-the-section>/<w>/<h>` as an obvious stand-in.
4. A labelled empty slot (`Photo needed: pan on a gas hob, 1600x1200`), and list the needed images in your report.

Show software with a real screenshot or a real working component. Rectangles arranged to look like a dashboard are not a screenshot. Do not draw physical products as flat SVG icons; use level 3 or 4.

### When no photos exist yet

The page must still look finished and specific. Grey boxes on a pale page are not a design.

- Let type and color carry it. Fill the hero with one committed color field from the product's material, and set the name, the price or the one decisive fact at display scale (96 px and up at desktop) as the visual.
- Use one photo slot, two at most. A slot fills its place in the composition in the page's own dark or accent tone, with a small label, so the layout already reads as if the photo were there.
- Search the product's repo, prototype and app store page first; usable photos and screens are often there (`craft.md` section 1). The product as a live component comes next.
- If nothing real exists, ask for it. A flat shape, a lone number or a shader scene does not replace material.
- Collect other missing facts in your report. Show a placeholder on the page only where a visitor would otherwise be misled.

Captions sit under the image and say something useful. Do not put tags or invented photo credits on images.

Bento grids: as many cells as items, no blank tile, and at least two cells carrying a real image or live fragment.

Logo walls: real SVG marks (Simple Icons, or the client's files), logo only, both themes checked. Only actual customers.

## 5. Palette and type for "premium"

"Premium", "artisan" and "editorial" pull every model to the same page: cream paper (`#f5f1ea`), brass or oxblood accent, espresso text, Fraunces or Instrument Serif. It is now as recognizable as the purple gradient. Take color from the product, its material or its light instead:

- cold silver, chrome and smoke
- deep green with bone and amber
- true off-black with one saturated accent
- cobalt on a single neutral
- rust against cool grey
- monochrome photography with no accent beyond the action

Use the cream palette only when the brand already owns it. Use a serif only when the brand has one or the product is a publication, and name why that face fits. Emphasize a headline word with weight or italic of the same family, never a second family. Italics with descenders need `line-height: 1.1` or more.

### What to do instead of the reflex (see also `craft.md`)

Removing tells leaves a clean, forgettable page. Premium comes from commitment. Decide these four before writing CSS, and put them in the brief:

1. **Anchor**: the one thing a visitor would describe to a friend. It takes at least half of the first screen.
2. **Tone**: a page color with a point of view (deep, saturated or truly neutral with strong contrast). Pale grey with a corporate blue button is as much a default as cream. So is near-black with one orange or neon accent: use it when the product's material asks for it, not twice in a row.
3. **Scale**: the largest type is at least 5 times the body size, and one later section changes scale sharply (a full-bleed field, one giant number, one line alone).
4. **Voice**: a typeface with character that suits the product, loaded as a real webfont with its license noted, not the system stack.

Check at 25% zoom: the page should show 2-3 clearly different shapes, not one column of equal blocks.

## 6. Actions and proof

- One label per intent. "Get in touch", "Contact us" and "Let's talk" on one page are one button with three names.
- Repeat the primary action after the strongest proof, not after every section.
- Proof is real or absent. Mark gaps `[customer quote needed]`; numbers come from the brief.
- Quotes: up to 3 lines, with name and role.
- Specs: group 10 rows into 2-3 clusters, or feature the 3-4 that sell and put the rest behind "All specifications". A hairline under every row is the default to avoid.
- One marquee per page at most.

## 7. Leave out

Each of these was added to look designed and says nothing:

- Scroll cues, mouse-wheel icons
- Section numbers (`01`, `002 / Features`), "Step 1 / Step 2" labels where a verb would do
- Version, beta or build stamps, unless the page announces that release
- City, weather, time or coordinates strips, "Est. 2018"
- Word strips (`DESIGN / BUILD / SHIP`), rotated side text, crosshair lines
- "Quietly trusted by", "From the field", "Field notes" and similar mock-poetic labels
- Stock counters and scarcity without real data
- Custom cursors

## 8. Performance

LCP under 2.5 s (hero image preloaded, sized), INP under 200 ms, CLS under 0.1 (reserve image, font and embed space). Grain and noise only on a fixed, `pointer-events: none` layer.

---
Sources: rewritten from taste-skill by Leonxlnx (MIT, github.com/Leonxlnx/taste-skill), with changes.
