<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules

Decisions the owner has made. Ask before going against one.

- **Save only the light or dark choice in the visitor's browser.** Never save answers, plans or personal data there, in cookies, localStorage or sessionStorage. The choice is saved by `src/lib/theme.ts`, and `ClearOldPlan` only deletes what an older version saved. If this ever changes, the privacy page (`src/content/legal.ts`) must change with it.
- **Stay within Vercel's free Hobby plan.** Its limits are shared with another project. Before adding server functions, storage or many optimised images, say how they affect the limits.
- **Keep the Next.js server.** Don't switch to a static export (`output: "export"`): the security headers in `next.config.ts` need the server.
- **Keep the site accessible.** Go through the checklist in `.github/pull_request_template.md` when you change how something looks or works.

## Working on a change

1. Start a branch from the latest `main`. Never commit to `main` directly: Vercel publishes it to the live site.
2. Make one commit per fix, with a message that says what changes for visitors.
3. Run `npm run lint`, `npm run build` and `npm run check:a11y`.
4. Open a pull request and fill in its checklist. Merge only when the owner says so.
