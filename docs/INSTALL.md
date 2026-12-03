# Installation

ui-taste is a standard [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview): a folder with a `SKILL.md`, reference files and scripts. Any agent that reads `SKILL.md` folders can use it.

## Quick reference

| Agent / tool | Command |
|---|---|
| skills.sh CLI (multi-agent) | `npx skills add yigitoo/ui-taste` |
| Claude Code, personal | `curl -fsSL https://raw.githubusercontent.com/yigitoo/ui-taste/main/install.sh \| bash` |
| Claude Code, project (team) | `... \| bash -s -- --project` then commit `.claude/skills/ui-taste` |
| Any skills directory | `... \| bash -s -- --dir <path>` |
| Specific version | `... \| bash -s -- --ref v1.0.0` |
| Claude.ai / Desktop | upload `ui-taste.skill` from [Releases](https://github.com/yigitoo/ui-taste/releases/latest) |
| Uninstall | `... \| bash -s -- --uninstall` (add `--project`/`--dir` if you used them) |

## Where skills live

| Agent | Personal | Project |
|---|---|---|
| Claude Code | `~/.claude/skills/ui-taste` | `.claude/skills/ui-taste` |
| Codex CLI and other `.agents`-style tools | `~/.agents/skills/ui-taste` (check your tool's docs) | `.agents/skills/ui-taste` |
| Cursor | use `npx skills add` (it knows Cursor's layout) | |

When unsure, `npx skills add yigitoo/ui-taste` detects installed agents and places the skill correctly.

## Manual install

```bash
git clone --depth 1 https://github.com/yigitoo/ui-taste.git /tmp/ui-taste
mkdir -p ~/.claude/skills && cp -R /tmp/ui-taste/skills/ui-taste ~/.claude/skills/
```

## Verify

Ask your agent: *"What does the ui-taste skill do?"* - or run the detector inside a project:

```bash
node ~/.claude/skills/ui-taste/scripts/detect-stack.mjs
```

Requirements for scripts: Node 18+ (detector, registry setup) and git (source fetcher). The skill itself has no runtime dependencies.

## Updating

Re-run the same install command; it replaces the folder. With skills.sh: `npx skills update` (or re-add).

## Recommended companions

ui-taste decides *what* and *how much*; these official skills know their library's API in depth:

```bash
npx skills add shadcn/ui                                                    # shadcn/ui
npx motion-ai                                                               # Motion skill + MCP
npx skills add https://github.com/emilkowalski/skills --skill ask-sonner    # Sonner
```
Magic UI and Animate UI keep their skills in their repos (`skills/magic-ui`, `skills/animate-ui`).
