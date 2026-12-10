#!/usr/bin/env bash
# Every relative link and heading anchor in the Markdown resolves. Web links are skipped, since
# the sandbox has no network.
set -euo pipefail

lychee --offline --include-fragments --no-progress '*.md' 'docs/*.md'
