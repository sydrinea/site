#!/usr/bin/env bash
# Build the site and publish dist/ to Cloudflare Workers; wrangler.jsonc names the Worker.
set -euo pipefail

astro build
wrangler deploy
