# sydneyn.dev

My personal website. The working rules are in [CLAUDE.md](CLAUDE.md), the design and conventions
in [docs/](docs/index.md).

Run the whole gate with `nix flake check`; enter the toolchain with `nix develop`. Preview with
`nix develop -c astro dev`, and publish with `nix develop -c bash scripts/deploy.sh`.

Code is MIT-licensed and the blog posts are CC BY-NC-SA 4.0; see [LICENSE](LICENSE).
