# ISMAIL portfolio

A bilingual portfolio for Ismail’s interactive websites and browser tools, built with React, Vite and TypeScript. The approved opening transforms a portrait into DOTIFY STUDIO as the visitor scrolls. Standard builds use a dotted initial and omit both personal photos.

## Run locally

Use Node 24 and npm 11.

```sh
npm ci
npm run dev
```

Run `npm run typecheck`, `npm run lint` and `npm run build` before review. Serve `dist` with a static server that supports directory indexes. The home page links to four case studies under `/work/`. English and Arabic reading layouts are built from the same components. Native links and an English reading view work without JavaScript.

## Project notes

- [Progress](PROGRESS.md) distinguishes implementation, testing and owner acceptance.
- [Handoff](HANDOFF.md) describes the standard and authorized private review builds.
- [Design](DESIGN.md) and [Decisions](DECISIONS.md) cover the composition and interaction.
- [QA](QA-REPORT.md) records tests and limits. [Tools](SKILLS-AND-TOOLS.md) lists the workflow.

Milestones 1 and 2 are accepted through 2.2. Milestones 3 and 4 await review. Keep all changes on the feature branch. Production changes require separate approval.
