# AGENTS.md

## Repository state

- This is currently a documentation/design scaffold, not a runnable application. The root contains `docs/requeriments.md` and `brand-kit/jetbrains-mono-inter-brand-kit.pdf`; no app entrypoint exists yet.
- There is no `package.json`, lockfile, build/test/lint configuration, CI configuration, or Git metadata. Do not assume npm scripts or invent project commands; add and document them when the application toolchain is introduced.

## Product constraints

- The requirements document is the source of truth: `docs/requeriments.md` (the filename spelling is intentional in the current tree).
- The MVP is a browser-only single-page app using vanilla HTML, CSS, and JavaScript. Do not add a framework, backend, API, authentication, or external database.
- Persist accounts and transactions in browser `LocalStorage`; financial data must not be sent to a server.
- MVP scope is one default account with extensible `accountId`-linked transactions. Support creating, viewing, deleting, calculating, and filtering income/expense transactions; editing, charts, export, and full multi-account management are out of scope.

## Design reference

- Use `brand-kit/jetbrains-mono-inter-brand-kit.pdf` as the visual reference. It pairs JetBrains Mono for headings with Inter for body text and defines the project palette, contrast, type scale, and icon style.

## Verification

- Since no automated checks exist yet, verify new browser behavior manually in a modern browser, including LocalStorage persistence after reload, form validation, recalculated totals, deletion, filters, empty states, and mobile layout.
- When adding build or test tooling, make its exact commands and any required order explicit in this file or the project README.
