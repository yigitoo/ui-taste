#!/usr/bin/env bash
# ui-taste installer
#   curl -fsSL https://raw.githubusercontent.com/yigitoo/ui-taste/main/install.sh | bash
#   ... | bash -s -- --project            # into ./.claude/skills (commit it with your repo)
#   ... | bash -s -- --dir ~/.agents/skills   # any skills directory (Codex, other agents)
#   ... | bash -s -- --ref v1.0.0         # a specific tag/branch
#   ... | bash -s -- --uninstall
set -euo pipefail

REPO="yigitoo/ui-taste"
REF="main"
DEST="${HOME}/.claude/skills"
UNINSTALL=0

while [ $# -gt 0 ]; do
  case "$1" in
    --project) DEST="$(pwd)/.claude/skills" ;;
    --dir) shift; DEST="${1/#\~/$HOME}" ;;
    --ref) shift; REF="$1" ;;
    --uninstall) UNINSTALL=1 ;;
    -h|--help)
      sed -n '2,8p' "$0" 2>/dev/null || true
      exit 0 ;;
    *) echo "ui-taste: unknown option $1" >&2; exit 1 ;;
  esac
  shift
done

TARGET="${DEST}/ui-taste"

if [ "$UNINSTALL" = 1 ]; then
  if [ -d "$TARGET" ]; then rm -rf "$TARGET"; echo "ui-taste: removed $TARGET"; else echo "ui-taste: nothing at $TARGET"; fi
  exit 0
fi

command -v tar >/dev/null || { echo "ui-taste: tar is required" >&2; exit 1; }
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

URL="https://codeload.github.com/${REPO}/tar.gz/${REF}"
echo "ui-taste: downloading ${REPO}@${REF}"
if command -v curl >/dev/null; then curl -fsSL "$URL" -o "$TMP/src.tgz"
elif command -v wget >/dev/null; then wget -qO "$TMP/src.tgz" "$URL"
else echo "ui-taste: curl or wget is required" >&2; exit 1; fi

tar -xzf "$TMP/src.tgz" -C "$TMP"
SRC="$(find "$TMP" -maxdepth 4 -type d -path '*/skills/ui-taste' | head -1)"
[ -n "$SRC" ] && [ -f "$SRC/SKILL.md" ] || { echo "ui-taste: SKILL.md not found in archive" >&2; exit 1; }

mkdir -p "$DEST"
if [ -d "$TARGET" ]; then
  echo "ui-taste: updating existing install at $TARGET"
  rm -rf "$TARGET"
fi
cp -R "$SRC" "$TARGET"
chmod +x "$TARGET"/scripts/*.sh "$TARGET"/scripts/*.mjs 2>/dev/null || true

echo "ui-taste: installed to $TARGET"
echo
echo "  Try it:  \"use ui-taste to review this page\""
echo "  Stack:   node \"$TARGET/scripts/detect-stack.mjs\""
echo "  Slop:    node \"$TARGET/scripts/slop-scan.mjs\" src"
echo
