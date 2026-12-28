# React agent setup

What a coding agent needs to work on your React project: the project's decisions, the checks that must always pass and a review it can run.

| File | What it is |
| --- | --- |
| `AGENTS.md` | A template for your project's decisions, one slot each |
| `examples/` | The same template filled in for a habit tracker (Vite) and a shop (Next.js) |
| `.agents/skills/react-review/SKILL.md` | The review, step by step |
| `package.json` | The one check command, `npm run check`, and the packages it needs |
| `.oxlintrc.json`, `vite.config.ts`, `playwright.config.ts` | The lint and test settings |
| `src/App.test.tsx`, `e2e/habits.spec.ts` | One component test and one end-to-end test, as examples |
| `.github/workflows/check.yml` | Runs `npm run check` on GitHub on every push |

## Add it to a Vite project

Give your agent this folder and ask it to do these steps:

1. Fill in `AGENTS.md` with the project's own decisions and put it at the top of the project. If the project already has a `CLAUDE.md`, put the lines there instead.
2. Copy the skill's folder to `.agents/skills/`. Claude Code reads skills from `.claude/skills/`, so copy it there for Claude Code.
3. Add the scripts and packages from `package.json` to the project's own, then run `npm install` and `npx playwright install chromium`.
4. Copy the settings files and the workflow file. Add `playwright.config.ts` and `e2e` to `include` in `tsconfig.node.json`.
5. Replace the two example tests with tests of your own decisions, then run `npm run check`.

## Add it to a Next.js project

Next.js brings its own lint settings, so keep them and leave out `.oxlintrc.json` and `vite.config.ts`. Set `lint` to `eslint` and `typecheck` to `next typegen && tsc --noEmit`, and set the port in `playwright.config.ts` to 3000. Next.js writes its own blocks into `AGENTS.md`; your lines go below them.
