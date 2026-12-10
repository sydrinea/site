# Working rules

Each rule names the check that enforces it, or says that it is a rule for judgment. Run the
whole gate with `nix flake check`; every failure message names the command that fixes it.

## Design and documentation

- Design comes first and is written in the documentation. `docs/` is the source and the website is
  built from it (`nix build .#docs`). The build fails on a broken reference or a page missing from
  a toctree. `docs/index.md` lists every page.
- One home per fact. Design lives in docstrings and `docs/`; results live on one findings page;
  nothing is written twice. A second copy drifts.
- Decision records are neutral, in three lists: **Implemented**, **Considered but rejected**,
  **Limitations**. No PR numbers, approvals, dates or "leaning".
- Comments, docstrings and docs describe the code as it is. Do not narrate change ("no longer",
  "replaced by", "used to", "until step N", "for now"). History belongs in git.
- A restated default or setting names the config field instead of repeating its value, or a test
  compares the two.
- The last step of every plan is a documentation re-review: check each statement against the code
  and strip narration.
- Every relative link and heading anchor resolves (`checks.links`).

## Conventions and the API catalogue

- Conventions are written in `docs/conventions.md`, for people and agents alike: naming, error
  handling, module layout, test layout, the patterns to follow, with one short example each. Update
  it when a convention is decided. Follow it; do not infer conventions from one file.
- `docs/api.md` is the generated catalogue of public functions, classes and methods. Search it
  before writing any function. Reuse before adding. It is never hand-edited: `nix run .#api` is
  its only writer, and `checks.api` fails when it is stale.
- Prefer changing a signature over writing a near-identical copy of a function. Do not change a
  signature that does not need to change.

## Change discipline

- Plan inside the existing repo structure and constraints. If a plan needs to break one, say so and
  ask before starting.
- Each PR has one purpose and is small enough to read in one sitting. If a change grows past that,
  stop and split it.
- Minimize cascading changes. Touch only what the task needs; no drive-by refactors or renames.
- Stay inside the existing design patterns and style. A new pattern is a decision for the human.
- Every new public name or API goes to the human for review before it is implemented, with the
  reason it is needed and the alternatives considered (including reusing an existing function and
  changing a signature).
- A new module starts as a thin API layer: signatures, types and docstrings with no bodies. Strict
  lint and type checks pass on it, the human reviews it, and only then are bodies written.
- Strict lint, format and type checks are on from the first commit (`checks.lint`, `checks.types`).
  Never add them later.

## Reproducibility and drift

- Nix is the toolchain and the only gate. CI builds one check per matrix entry with
  `nix build .#checks.<system>.<name>` and runs nothing else.
- `flake.lock` pins everything. Pin a library separately only where its output depends on the
  version, and say why in a comment beside the pin.
- Scripts live in `scripts/`, never inline in Nix, so they can be linted and run on their own
  (`checks.scripts`). Nix files only wire tools to scripts.
- A generated file is never edited by hand. A check regenerates it and diffs, and one command is
  its only writer.
- Define each shared fact once, in data (a config file, a table), and have everything else read
  it.
- Do not write a checker by hand when the toolchain's own check does the job.

## Names, migrations and tests

- One name, one definition. When a metric's or function's meaning changes, give each version its
  own explicit name and relabel or drop the earlier results; never reuse the name.
- A rename is a clean break: no shims, aliases, dual paths or "kept for now" code. A migration plan
  lists each temporary bridge and the step that removes it, and ends with a sweep that searches
  for every old name and reports what remains (target: nothing).
- Write acceptance tests before the feature.
- A new test fails first, on the intended assertion, before the code that makes it pass. A test
  for a known gap is marked `pending` with the reason and runs as a strict expected failure, so it
  fails the run when it starts passing.
- Test folders: `unit/` (one function or class), `integration/` (several parts together),
  `behavior/` (Given/When/Then scenarios), `property/` (invariants over whole runs; the only place
  for slow tests). A test's docstring is the only place it is described.
- Run lint, format, types and tests locally before pushing.

## Git and pull requests

- Stage files by explicit path, never `git add -A`; untracked files may be the user's.
- Merge with `gh pr merge --merge`, never squash or rebase. Bring main into a branch by merging it.
- Retarget a stacked PR before merging its base. Ask before deleting a remote branch.
- Old commits are immutable: use `git worktree` for history work, and never rebase or force-push a
  shared branch.
- Push over HTTPS with `gh auth git-credential` when SSH fails. Pass `--head` to `gh pr create`.
- Nix sees only tracked files: `git add` a new file before running a `nix` command.
- Pass file names to `nix fmt`; a bare `nix fmt` waits on stdin.
- Do not start a long computation before the plan is approved.
