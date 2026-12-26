# Redesigning something that exists

Read this before restyling a live page or app. The common failure is treating a redesign as a blank page and losing what already worked.

## 1. Choose the mode

| Mode | When | What may change |
|---|---|---|
| **Preserve** | Structure and content are sound, it looks dated | Type, spacing, color use, states, motion |
| **Overhaul** | Structure is the problem, or the user wants a new look | The visual language; content, URLs and behavior stay |
| **New brand** | The identity itself is changing | Treat as new work |

If the request fits two modes, ask once: "Should this keep the current look and improve it, or start fresh visually?" "Polish", "clean up" and "modernize" mean Preserve.

## 2. Audit first

Screenshot the current state at 1440 and 375 px and run `slop-scan.mjs` for a baseline. Then note:

- **Brand**: colors, type, logo, radius, voice. A brand that is already purple or cream stays so.
- **Works**: patterns users know, copy that is specific, accessibility already in place.
- **Broken**: hierarchy, contrast, missing states, mobile, slop tells.
- **Depends on it**: ranking URLs, metadata, analytics events, tests that select by text or id.

Tell the user in 3-6 lines what you keep, change and drop.

## 3. Change in this order

Stop when the request is met. The first three carry most of the improvement at the least risk.

1. Remove: redundant text, borders, badges, effects
2. Typography
3. Spacing and grouping
4. Color: one accent, unified neutrals, contrast
5. States and motion
6. Recompose the hero or key screen
7. Replace a whole block

Fix the shared component or token, then check every screen that uses it.

## 4. Ask before changing

- URLs, slugs and anchor ids
- Primary navigation labels and order
- Form field names, order and autocomplete attributes
- Logo, legal, consent and cookie text
- Analytics hooks and test ids
- Copy meaning. Fixing a typo is fine; a new claim is not

## 5. Finish

Show before and after at both widths. The scan score must not be worse, and focus, alt text and keyboard paths must still work.

---
Sources: condensed from taste-skill by Leonxlnx (MIT, github.com/Leonxlnx/taste-skill), with changes.
