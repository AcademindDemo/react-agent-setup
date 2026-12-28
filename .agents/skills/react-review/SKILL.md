---
name: react-review
description: Reviews a React change against this project's decisions, covering state, the server and client boundary, raw HTML, tests and keyboard use. Use after a React feature is built or changed, before it is merged.
---

# React review

Review the change and report what you find. Don't edit any files: the person who asked decides what gets fixed.

## Steps

1. Read `AGENTS.md`, the task the change was built for, and the whole change against the main branch.
2. Run the project's check command. If it fails, report that first. Don't repeat what it already reports.
3. State: each value has one owner, and nothing is stored that can be calculated from other state or props.
4. Server Functions: each one checks its caller itself, before it reads or changes anything, and takes the user from the session, never from the form.
5. Client Components: `'use client'` sits on the small interactive parts, and each prop that crosses to them carries only the fields they show.
6. Raw HTML: `dangerouslySetInnerHTML` never gets text a user wrote unless it is sanitized first.
7. Tests: for each test this change also edited, say its name, its action and its check in plain words, before and after. Hold them against the decision the test stands for, and report a check that no longer proves it.
8. If you have a browser tool, open the page, use the feature with the keyboard only, reload it, and read the console and the network requests.

## Report

List the findings, most serious first. For each one give:

- the file and line
- what happens to a user because of it
- the line in `AGENTS.md` or the step above that it breaks, or "none" for a suggestion
- the evidence: the code, the command's output or what you saw in the browser

Say which steps you couldn't do.
