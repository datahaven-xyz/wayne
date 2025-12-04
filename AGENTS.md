# AGENTS
1. `.cursor/rules/dapp-rules.mdc` applies repo-wide: TypeScript, Mantine UI, Jotai, TanStack Query, strictly functional components.
2. `.cursor/rules/reown-appkit.mdc` enforces pnpm workflow, Reown AppKit config, and `.env`-backed `NEXT_PUBLIC_PROJECT_ID`; never re-init Next.js scaffolding.
3. Install deps with `pnpm install`; use Node 22/24 and run env-sensitive commands via `dotenvx run -f .env -- <command>`.
4. Local dev: `pnpm dev` (port 3002); production: `pnpm build` then `pnpm preview` or `pnpm start`.
5. Lint stack: `pnpm lint`, `pnpm lint:react`, `pnpm lint:exports`, `pnpm stylelint`, `pnpm spell`; fix CSS using `pnpm stylelint:fix`.
6. Types + schema safety: `pnpm typecheck` and `pnpm typegen`; lefthook enforces both pre-commit.
7. Tests: `pnpm test`, `pnpm test:unit`, `pnpm test:integration`; single case via `pnpm vitest path/to/file.test.ts -t "name"`.
8. Playwright e2e: `pnpm playwright:test tests/e2e/bucketFiles.spec.ts -- --grep "scenario"` after `playwright install chromium --with-deps`.
9. Formatting: Biome-controlled (2 spaces, ≤80 cols, single quotes, semicolons); do not add Prettier configs.
10. Imports must use tsconfig aliases (`@/...`), stay sorted, favor named exports, and isolate side-effect modules.
11. Prefer `interface`/`type` unions, `as const` objects, and zero `any` except unavoidable upstream cases.
12. Naming: camelCase variables, PascalCase components, hooks prefixed with `use`, kebab-case directories and files.
13. State management: Jotai for local atoms, TanStack Query for async data, avoid redundant derived state in `useEffect`.
14. UI: Mantine v8 + shared theme tokens, CSS modules for layout, responsive breakpoints, and no inline styles.
15. Error handling: guard clauses, early returns, log via `shared/logger`, surface user-friendly copy.
16. Security: keep `.env` under dotenvx, rotate via `pnpm env:rotate`, never hardcode secrets or credentials.
17. Networking/storage must reuse helpers in `services/` and `utils/` before creating new fetch logic.
18. Performance: default to `const`, memoize heavy selectors, lazy-load large modules, fix Biome warnings promptly.
19. Accessibility: Mantine components need aria labels, keyboard focus states, skip links; ensure cross-device navigation.
20. Pre-commit: ensure lint/type/test suites (incl. `pnpm test:ci*`) pass with `SKIP_ENV_VALIDATION` via dotenvx before pushing.
