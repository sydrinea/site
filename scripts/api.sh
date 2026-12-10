#!/usr/bin/env bash
# `api.sh check` fails when docs/api.md differs from the generated catalogue; `api.sh write`
# rewrites it. $CATALOGUE is the language's command that prints the catalogue to stdout.
set -euo pipefail

case "${1:-}" in
  check)
    # shellcheck disable=SC2086 # $CATALOGUE is a command with arguments
    $CATALOGUE | diff -u docs/api.md - || {
      echo "regenerate it with: nix run .#api" >&2
      exit 1
    }
    ;;
  write)
    # shellcheck disable=SC2086
    $CATALOGUE > docs/api.md
    ;;
  *)
    echo "usage: api.sh check|write" >&2
    exit 2
    ;;
esac
