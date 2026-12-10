#!/usr/bin/env bash
# Strict type check; tsconfig.json sets `strict`.
set -euo pipefail

tsc --noEmit
