#!/usr/bin/env bash
# Strict lint and format check. The rules live in scripts/lint-rules.json so no project file can weaken
# them.
set -euo pipefail

biome check --config-path=scripts/lint-rules.json . || {
  echo "fix with: nix develop -c biome check --write --config-path=scripts/lint-rules.json ." >&2
  exit 1
}
