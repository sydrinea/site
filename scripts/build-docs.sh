#!/usr/bin/env bash
# Build the site from docs/ into the directory given as $1, with docs/index.md as its root.
# Sphinx reads Markdown, so this does not depend on the project's language. -n -W: a broken
# reference or a page missing from a toctree fails the build.
set -euo pipefail

out=$1
sphinx-build -n -W --keep-going -b html -C \
  -D extensions=myst_parser -D html_theme=furo -D project=docs \
  -d "${TMPDIR:-/tmp}/doctrees" docs "$out"
touch "$out/.nojekyll"
