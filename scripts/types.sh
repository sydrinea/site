#!/usr/bin/env bash
# Strict type check of .ts and .astro files; tsconfig.json sets `strict`.
set -euo pipefail

astro check
