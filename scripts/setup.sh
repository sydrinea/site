# shellcheck shell=bash
# Sourced before every check, the dev shell and the `api` app: language-specific environment.
# $NODE_MODULES is the Nix-built node_modules. A writable directory of links to its entries, so
# tools can keep their caches in it; a local `npm install` takes precedence.
export NODE_NO_WARNINGS=1
export ASTRO_TELEMETRY_DISABLED=1
if [ ! -e node_modules ]; then
  mkdir node_modules
  for entry in "$NODE_MODULES"/* "$NODE_MODULES"/.[!.]*; do
    ln -s "$entry" node_modules/
  done
fi
export PATH="$PWD/node_modules/.bin:$PATH"
