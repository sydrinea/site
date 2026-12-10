# shellcheck shell=bash
# Sourced before every check, the dev shell and the `api` app: language-specific environment.
# $NODE_MODULES is the Nix-built node_modules; a local `npm install` takes precedence.
export NODE_NO_WARNINGS=1
[ -e node_modules ] || ln -s "$NODE_MODULES" node_modules
export PATH="$PWD/node_modules/.bin:$PATH"
