{
  description = "Project toolchain and checks";

  # The whole toolchain comes from this one input; flake.lock pins it, so the lock file is the
  # record of what ran. Update it deliberately with `nix flake update`. The URL is an immutable
  # channel release; flake.lock stores its hash.
  inputs.nixpkgs.url = "https://releases.nixos.org/nixos/unstable/nixos-27.05pre1133805.c555305170f8/nixexprs.tar.xz";

  # This file only wires tools to scripts. Every script lives in scripts/, where `checks.scripts`
  # lints it, and runs from the project root.
  outputs =
    { self, nixpkgs }:
    let
      lib = nixpkgs.lib;
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "aarch64-darwin"
      ];
      forAllSystems = f: lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
      scripts = "${./scripts}";

      # ---- language: TypeScript (the only language-specific part; replace it to change language) ----
      # Everything else reads only the fields returned here:
      #   tools      packages every check, the dev shell and the `api` app put on PATH
      #   env        environment variables for every check, the dev shell and the `api` app
      #   setup      a script sourced first (library paths and the like)
      #   lint       script; fails on bad formatting or a broken lint rule
      #   types      script; fails on a type error (a language without static types: `true`)
      #   tests      script; fails when a test fails
      #   catalogue  command that prints docs/api.md to stdout: every public function, class and
      #              method with its signature and the first line of its documentation, as Markdown
      #              with a `## module` heading per module and a `- ` bullet per name
      # Replace the matching files in scripts/ with it. Scripts run through `bash`, since the sandbox
      # has no /usr/bin/env. Pin a library by overriding it here only
      # when its output depends on the version, and say why in a comment next to the override.
      language = pkgs: {
        tools = [
          pkgs.nodejs_24
          pkgs.biome
        ];
        # node_modules is built from package-lock.json alone, so the sandbox needs no network.
        env.NODE_MODULES =
          (pkgs.importNpmLock.buildNodeModules {
            npmRoot = lib.fileset.toSource {
              root = ./.;
              fileset = lib.fileset.unions [
                ./package.json
                ./package-lock.json
              ];
            };
            nodejs = pkgs.nodejs_24;
          }).outPath
          + "/node_modules";
        setup = "${scripts}/setup.sh";
        lint = "bash ${scripts}/lint.sh";
        types = "bash ${scripts}/types.sh";
        tests = "bash ${scripts}/tests.sh";
        catalogue = "node --experimental-strip-types --no-warnings ${scripts}/catalogue.ts";
      };

      # ---- checks ----------------------------------------------------------------------------
      # Each runs in the sandbox on the git-tracked tree only (no .git, no network). Every
      # failure message names the command that fixes it.
      mkChecks =
        pkgs:
        let
          lang = language pkgs;
          check =
            name: tools: command:
            pkgs.runCommand "check-${name}"
              (
                {
                  nativeBuildInputs = tools;
                  src = self;
                  CATALOGUE = lang.catalogue;
                  # lychee loads CA certificates at startup on Linux, even offline.
                  SSL_CERT_FILE = "${pkgs.cacert}/etc/ssl/certs/ca-bundle.crt";
                  # The site build and test run start a server on localhost; macOS sandboxes forbid that.
                  __darwinAllowLocalNetworking = true;
                }
                // lang.env
              )
              ''
                cp -r $src work && chmod -R u+w work && cd work
                export HOME=$TMPDIR
                source ${lang.setup}
                ${command}
                touch $out
              '';
        in
        {
          lint = check "lint" lang.tools lang.lint;
          types = check "types" lang.tools lang.types;
          tests = check "tests" lang.tools lang.tests;
          api = check "api" lang.tools "bash ${scripts}/api.sh check";
          links = check "links" [ pkgs.lychee ] "bash ${scripts}/check-links.sh";
          scripts = check "scripts" [ pkgs.shellcheck ] "shellcheck ${scripts}/*.sh";
          docs = self.packages.${pkgs.stdenv.hostPlatform.system}.docs;
        };
    in
    {
      checks = forAllSystems mkChecks;

      packages = forAllSystems (pkgs: {
        docs =
          pkgs.runCommand "docs"
            {
              nativeBuildInputs = [
                (pkgs.python3.withPackages (ps: [
                  ps.sphinx
                  ps.furo
                  ps.myst-parser
                ]))
              ];
              src = self;
            }
            ''
              export HOME=$TMPDIR
              cd $src
              bash ${scripts}/build-docs.sh $out
            '';
      });

      formatter = forAllSystems (pkgs: pkgs.nixfmt);

      devShells = forAllSystems (
        pkgs:
        let
          lang = language pkgs;
        in
        {
          default = pkgs.mkShell (
            {
              packages = lang.tools ++ [
                pkgs.lychee
                pkgs.shellcheck
                pkgs.git
              ];
              shellHook = "source ${lang.setup}";
            }
            // lang.env
          );
        }
      );

      apps = forAllSystems (
        pkgs:
        let
          lang = language pkgs;
        in
        {
          # The only writer of docs/api.md.
          api = {
            type = "app";
            program = lib.getExe (
              pkgs.writeShellApplication {
                name = "api";
                runtimeInputs = lang.tools;
                runtimeEnv = lang.env;
                text = ''
                  export CATALOGUE="${lang.catalogue}"
                  # shellcheck source=/dev/null
                  source ${lang.setup}
                  bash ${scripts}/api.sh write
                '';
              }
            );
          };
        }
      );
    };
}
