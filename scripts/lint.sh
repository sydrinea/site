#!/usr/bin/env bash
# Strict lint and format check. The rules live in scripts/lint-rules.jsonc so no project file can weaken
# them.
set -euo pipefail

biome check --config-path=scripts/lint-rules.jsonc . || {
  echo "fix with: nix develop -c biome check --write --config-path=scripts/lint-rules.jsonc ." >&2
  exit 1
}
