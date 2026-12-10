# Conventions

## Module layout

- `src/lib/` holds pure functions, one concern per file, each with a unit test under
  `tests/unit/` of the same name.
- `src/components/` holds Astro components; `src/layouts/` holds page shells; `src/pages/` holds
  routes only.
- Shared facts (name, domain, socials, analytics id) live in `data/site.json` and are imported,
  never retyped.

## Components first

- A UI element used more than once is a component in `src/components/`, built and tested before
  any page that uses it. Pages and layouts only compose components; they contain no repeated raw
  HTML for a button, a list row, a pill or a link.
- A component's props are its API: each is an exported interface in `src/components/props.ts`,
  listed in `docs/api.md` and exercised by a test that renders it (`tests/unit/` for one component,
  `tests/integration/` for a page of them). A component with no props (`Pill`, `Prose`) takes only
  a slot and has no interface.
- A new function is an exported `declare function` (signature and docstring only) until its test
  is written. The test then gets a stub that returns a wrong value, so it fails on its assertion
  before the body exists.
- Styling for an element lives in the one component that owns it.

## Naming

- Files are `kebab-case.ts` for modules and `PascalCase.astro` for components.
- A function is named for what it returns (`sortByDateDesc`, `ogImageUrl`).

## Tests

- `tests/unit/` has one file per `src/lib/` module, `tests/integration/` builds the site and
  inspects `dist/`, and `tests/behavior/` holds Given/When/Then scenarios.
- A test's name is its only description.

## Public names

- Every exported function has a one-line docstring; the first line is what `docs/api.md` shows.
