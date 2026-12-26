# Comparison: v1.1 and v1.2

The pictures in the README come from this test. It is small, so treat it as an illustration, not a benchmark.

## How it was done

- Two briefs, each given to a fresh Claude Sonnet agent that was told to follow one version of the skill and nothing else.
- One run per page. The v1.2 landing page is the second attempt: the first exposed a gap in the skill, the skill was changed, and a new agent started over.
- "v1.1" is that release plus routing to optional companion skills. The v1.2 pages were made just before a few last wording fixes to the skill.
- Screenshots were taken with Playwright in light mode with reduced motion.
- The companies and all data are invented. The judgments below are the maintainers' own; nobody rated the pages blind.

## Landing page

Brief: "Landing page for Halden, a small company that makes a cast-iron pan. It's pre-seasoned, 26 cm, 2.1 kg, made in a foundry in Bursa, ships in Turkey, 2.400 TL, 10-year guarantee. We want people to order. Should feel premium. English copy."

| v1.1 | v1.2, first draft | v1.2 |
|---|---|---|
| ![Cream page with serif type](../assets/full/landing-v1.1.png) | ![Pale grey page with empty photo slots](../assets/full/landing-v1.2-draft.png) | ![Near-black page with an orange field and giant numbers](../assets/full/landing-v1.2.png) |
| [HTML](../examples/comparison/landing-v1.1.html) | [HTML](../examples/comparison/landing-v1.2-draft.html) | [HTML](../examples/comparison/landing-v1.2.html) |

| | v1.1 | v1.2, first draft | v1.2 |
|---|---|---|---|
| Page color | Cream | Pale grey | Near-black |
| Headline face | Serif | System sans | Archivo Expanded |
| Main visual | Drawn pan | Empty photo slot | The 26 cm measurement |
| Photo slots | 0 | 2 | 1 |
| `slop-scan` v1.2 score, lower is better | 3 | 0 | 0 |

**Still wrong in v1.2:** the photo slot is large and empty until someone adds a photo, three care tips sit in an even row, and near-black with orange could become the next cliché. The skill now warns against using it twice in a row.

## Invoices screen

Brief: "Invoices screen for a small-business accounting app. The owner opens it a few times a week to see who hasn't paid and chase them. Needs the invoice list (about 14 rows of realistic sample data), filtering, a way to send a reminder, and creating a new invoice. Make it look professional."

| v1.1 | v1.2 |
|---|---|
| ![Invoices with five summary tiles](../assets/full/invoices-v1.1.png) | ![Invoices with one total above the list](../assets/full/invoices-v1.2.png) |
| [HTML](../examples/comparison/invoices-v1.1.html) | [HTML](../examples/comparison/invoices-v1.2.html) |

| | v1.1 | v1.2 |
|---|---|---|
| Summary tiles | 5 | 0 |
| Rows with a badge in the default view | 10 of 10 | 5 of 14 |
| Places the unpaid total appears | 2 | 1 |
| `slop-scan` v1.2 score | 0 | 0 |

**What v1.1 did better:** it opens on unpaid invoices, while v1.2 opens on all of them. Its aging totals could also suit someone who reports on debt.

**Still wrong in v1.2:** "Send reminder" repeats on every unpaid row, including invoices that are not due yet.

Both invoice screens score 0, which is why the skill also asks for screenshots.

## Repeat it

Install either version, give a new agent one of the briefs above and ask for a single HTML file. Results will vary between runs and models. If yours comes out worse, please [open an issue](https://github.com/yigitoo/ui-taste/issues/new/choose) with a screenshot.
