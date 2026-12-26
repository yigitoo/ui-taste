# Contributing

Thanks for helping keep ui-taste sharp and current.

## Good contributions
- **Fact updates**: a library shipped a new major, renamed an API, changed license or maintenance status. Include a link to the commit, changelog or docs page.
- **Better judgment**: a rule that produces better UI, with a before/after or a short rationale.
- **New recipes** for common sections, following the format in `references/recipes.md`.
- **New library reference files** (`references/libraries/<name>.md`) - follow the existing structure: role, use for, avoid for, install, the 90% API, taste rules, gotchas, links. Add the library to `decision-matrix.md`, `libraries/README.md`, `docs/LIBRARIES.md` and the README table.
- **Script improvements** (`detect-stack.mjs`, `setup-registries.mjs`, `slop-scan.mjs`) - keep them dependency-free and read-only unless a flag says otherwise.
- **New slop rules** (`slop-scan.mjs`): add the tell to `references/anti-slop.md` first, then a rule with a fix string, a positive case in `tests/fixtures/slop/` and a false-positive guard in `tests/fixtures/clean/`. A rule that fires on tasteful code is worse than no rule.

## Rules
1. Verify against source or official docs. No API from memory.
2. Keep `SKILL.md` short - details belong in `references/`.
3. Don't copy large chunks of other projects' docs or skills; summarize and link.
4. Don't vendor library code into this repo.
5. Use plain ASCII punctuation in skill files where practical (they're read by many tools).

## Local checks
```bash
node skills/ui-taste/scripts/detect-stack.mjs path/to/some/project
bash -n skills/ui-taste/scripts/fetch-sources.sh
node --test tests/*.test.mjs
node skills/ui-taste/scripts/slop-scan.mjs tests/fixtures/slop
```

## Releases
Tag `vX.Y.Z`; CI attaches `ui-taste.skill` (a zip of `skills/ui-taste`) to the GitHub release.
