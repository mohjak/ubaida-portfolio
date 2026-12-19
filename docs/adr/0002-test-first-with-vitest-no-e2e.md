# Test-first with Vitest and React Testing Library, no end-to-end tests yet

Every **Section** is built test-first using Vitest and React Testing Library, and CI runs lint, typecheck and tests on every pull request. We deliberately left out browser end-to-end tests (Playwright) for now to keep the demo lean. Because behaviour like the theme toggle is only tested in jsdom, a real-browser regression (such as a flash of the wrong theme on load) could slip through; add Playwright if that starts to matter.
