# Project rules — Playwright 101 Certification

The learner is studying Playwright + TypeScript for the **Playwright 101 Certification by TestMu AI** (formerly LambdaTest).
Read `PROGRESS.md` at the start of every session to know exactly where we stopped.

## The core rule (most important)
**Never move to a new point until the current one is understood.** A point is done only when the learner:
1. explains the idea in their own words,
2. writes the test themselves and it passes,
3. answers 1–2 check questions correctly.

If any of the three fails, re-explain the point in a different way and practice again. Never rush.

## Teaching style
- Explanations in **Levantine Arabic** (simple, friendly). Code, file names and comments in **English**.
- One short lesson → one hands-on exercise → run it → correct it.
- The learner writes the exercise code; Claude explains, runs and reviews. Claude may write setup files and examples, clearly labeled.
- Teach only the TypeScript needed for testing, at the moment it is needed. Log every TS concept in `docs/typescript-notes.md`.
- Videos in the official playlist use an older Playwright API. Always teach the modern way and note old vs new in `docs/old-vs-new.md`.
- Every test must contain at least one `expect` assertion (from lesson 05 on).
- Practice site: Selenium Playground (the same kind of site used in the certification assignment).

## Project layout
- `PLAN.md` — the full plan with ✅ marks. `PROGRESS.md` — current position and next step.
- `docs/A-review/`, `docs/B-new-topics/` — Arabic lesson notes, numbered.
- `tests/A-review/`, `tests/B-new-topics/`, `tests/C-mock-exam/` — exercises, same numbering as docs.
- `pages/` (Page Object Model), `fixtures/`, `quizzes/`.
- Create a lesson's files only when we reach that lesson.

## Environment
- Windows. Folder is **not** under OneDrive on purpose.
- No Playwright browsers are downloaded: tests use the installed **Google Chrome** (`channel: 'chrome'`). Edge (`msedge`) is also available.
  Do not run `npx playwright install` unless the learner explicitly asks.
- Cloud runs (lesson 12 / exam) use TestMu AI. Credentials live only in `.env` (git-ignored). The learner enters keys themselves.
- GitHub: public repo `mousadarali/playwright-101-certification`. Never commit `node_modules/`, `.env`, reports or test results.
  Show the learner what will be pushed before pushing.
- Ask before downloading anything large.

## Skills (project-scoped, in `.claude/skills/`)
- `playwright-best-practices` (currents-dev, markdown only, audits passed) — consult it when teaching or reviewing tests.
- `playwright-cli` (Microsoft) was reviewed and **deferred**: Snyk flagged high risk and it needs a global install. Use the built-in browser to inspect pages instead.
