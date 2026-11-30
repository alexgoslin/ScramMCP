#!/bin/sh
# Copies the Scram skills (the skills/ folder next to this script) into the folders AI apps read
# your personal skills from:
#   the ChatGPT desktop app and OpenAI's Codex:  ~/.agents/skills
#   Claude Code:                                 ~/.claude/skills  (or $CLAUDE_CONFIG_DIR/skills)
# (The Claude app and claude.ai keep skills in your account instead: upload the ZIPs there.)
#
# Usage:  sh install-skills.sh            both
#         sh install-skills.sh chatgpt    the ChatGPT desktop app and Codex only
#         sh install-skills.sh claude-code
#
# An older copy of a Scram skill is replaced. A folder with the same name that isn't a Scram
# skill is left alone. Restart the app afterwards (Claude Code picks new skills up by itself).

set -eu
here=$(cd "$(dirname "$0")" && pwd)
src="$here/skills"
which="${1:-all}"

install_into() {
  dest="$1"
  mkdir -p "$dest"
  for dir in "$src"/*/; do
    name=$(basename "$dir")
    [ -f "$dir/SKILL.md" ] || continue
    target="$dest/$name"
    if [ -e "$target" ] && ! grep -q "^name: $name\$" "$target/SKILL.md" 2>/dev/null; then
      echo "  skipped $name: $target exists and isn't a Scram skill"
      continue
    fi
    rm -rf "$target"
    cp -R "$dir" "$target"
    echo "  $name"
  done
}

case "$which" in
  all | chatgpt | claude-code) ;;
  *) echo "Usage: sh install-skills.sh [all|chatgpt|claude-code]" >&2; exit 2 ;;
esac
if [ "$which" = all ] || [ "$which" = chatgpt ]; then
  echo "The ChatGPT desktop app and Codex ($HOME/.agents/skills):"
  install_into "$HOME/.agents/skills"
fi
if [ "$which" = all ] || [ "$which" = claude-code ]; then
  dest="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills"
  echo "Claude Code ($dest):"
  install_into "$dest"
fi
echo "Done. Restart the ChatGPT app (or start a new Codex or Claude Code session) to use them."
