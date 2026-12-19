<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Engineering principles

### Design system and theming

- We care a lot about design systems. Always use the existing theme (colors, spacing, typography, and other tokens) wherever possible.
- Don't hard-code values the theme already provides. If something is missing, add it to the theme instead of writing a one-off style.

### UI component architecture

- Keep UI components clean and reusable.
- Before writing a new component, check whether an existing one already fits or can be extended.
- Keep components small and focused. Pull shared patterns out into reusable components rather than duplicating markup or styles.

### Simplicity, maintainability, scalability

- Prefer the simple solution.
- For every change, think about how easy it will be to maintain and how well it will scale.

### Mobile-first design

- Design mobile-first. Write base styles for a ~375px phone screen and add `sm:`/`md:` overrides for larger screens, never the reverse.
- Check every UI change at mobile width (nothing may overflow horizontally) as well as on desktop.
