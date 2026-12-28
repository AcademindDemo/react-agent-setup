# Project decisions

## App and data

- This is a plain Vite app. Everything runs in the browser.
- Save the habits and today's ticks in browser storage.

## Components and styling

- New components go in `src/components`, one file each. Use the existing Card for every frame.
- Style components with CSS Modules, one file beside each component.

## State

- App owns the habits and the selected day; pass them down as props. The filter is in the URL.
- Ask before adding a store library.

## Framework and docs

- Look up React's APIs in https://react.dev/llms.txt before using one you haven't checked.

## Done

- Before you say you're done: `npm run check` passes, and every control works with the keyboard only.
