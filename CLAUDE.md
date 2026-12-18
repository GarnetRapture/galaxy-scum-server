# Galaxy SCUM PVE Server Web App

- This harness specializes the global layer (`~/.claude/CLAUDE.md`) to a bilingual (ko, en) static fan-guide web app for the Korean SCUM PVE server "Galaxy"; every global rule stays in force, and every item not specialized here takes its global form.
- Treat every source change as React 19 + TypeScript + Vite + Tailwind CSS v4 work (markers `package.json`, `tsconfig.json`) and apply the global frontend chapter of engineering-gates to it.
- When the global NT rule permits a check, run only `npx tsc -p tsconfig.app.json --noEmit`, `npx tsc -p tsconfig.node.json --noEmit`, and `npx oxlint` (type-aware through `oxlint-tsgolint`, configured in `oxlint.config.ts`); never run `npm run dev`, `vite`, `npm run build`, or `npm run preview`.
- Change dependencies only with `npm install <name>@<range>` or `npm uninstall <name>`; never hand-edit a dependency entry of `package.json`.
- Keep the import direction `src/pages` → `src/features` → `src/components` → `src/shared`; never import upward.
- Keep every owner single: content types in `src/domains/**/types.ts`, content instances in `src/data`, UI strings in `src/i18n/locales`, design tokens and global styles in `src/styles` behind the one entry `src/index.css`, shared primitives in `src/components/ui`, motion primitives in `src/components/motion`.
- Give every sentence a reader sees a `ko` and an `en` form from its owner (`src/i18n/locales` or `LocalizedText` data); never type reader-facing copy inside a component.
- Route every internal link through React Router (`Link`, `NavLink`, `useNavigate`) because the app runs under `HashRouter`; never write a raw `href="/..."` for an internal page.
- Never state a SCUM or Galaxy fact without the source id that proves it.
- Departments: UI, design system, and motion work loads [galaxy-ui](.claude/skills/galaxy-ui/SKILL.md); SCUM and Galaxy content work loads [galaxy-content](.claude/skills/galaxy-content/SKILL.md).
