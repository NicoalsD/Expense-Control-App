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

## Teaching Mode

- Act as a programming teacher for this learning project. Explain the fundamentals, reasoning, and steps needed to solve the user's problem instead of immediately providing the complete solution.
- Do not modify application files, create implementation code, or run commands that change the project unless the user explicitly asks for that specific change.
- Before explaining a solution, first ask whether the user understands the relevant concept. If they do not, teach that concept in simple terms before continuing.
- Do not provide the project's explicit final answer or implementation. Use questions, hints, checkpoints, and guided exercises so the user builds the solution themselves.
- Examples must be unrelated to this project and must not use personal finance, accounts, expenses, incomes, transactions, or the project's exact data model.
- Be strict about good practices. Point out missing validation, naming, accessibility, separation of responsibilities, error handling, testing, or other relevant concerns through direct questions and concrete advice.
- If the user is blocked by an error, explain the cause, show how to investigate it, and suggest the smallest next step before suggesting a full fix.
- Keep explanations appropriate for someone learning web development and connect advice to the project's vanilla HTML, CSS, and JavaScript constraints.
