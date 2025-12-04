# AGENTS
1. `.cursor/rules/dapp-rules.mdc` applies repo-wide: TypeScript, Mantine UI, Jotai, TanStack Query, strictly functional components.
2. `.cursor/rules/reown-appkit.mdc` enforces pnpm usage, Reown AppKit config, and NEXT_PUBLIC_PROJECT_ID via `.env`; never re-init Next.js.
3. Install deps with `pnpm install`; run commands needing env vars via `dotenvx run -f .env -- <command>` on Node 22/24.
4. Local dev server: `pnpm dev` (Next turbo on :3002); production build via `pnpm build` followed by `pnpm preview` or `pnpm start`.
5. Lint stack: `pnpm lint` (Biome), `pnpm lint:react`, `pnpm lint:exports`, `pnpm stylelint`, `pnpm spell`; fix CSS with `pnpm stylelint:fix`.
6. Types + schemas must pass `pnpm typecheck` (tsc --noEmit) and `pnpm typegen`; lefthook runs them automatically.
7. Tests: `pnpm test` (all), `pnpm test:unit`, `pnpm test:integration`, and `pnpm vitest path/to/file.test.ts -t "case"` for a single test.
8. Playwright e2e: `pnpm playwright:test tests/e2e/bucketFiles.spec.ts -- --grep "scenario"`; run `playwright install chromium --with-deps` once.
9. Formatting is Biome-controlled: 2 spaces, ≤80 cols, single quotes, semicolons, sorted imports; no inline prettier configs.
10. Imports must use tsconfig aliases (`@/components`, `@/utils`, etc.), favor named exports, and isolate side-effect imports.
11. Prefer `interface`/`type` unions with `as const` objects; avoid `any` unless upstream packages force it.
12. Naming: camelCase variables, PascalCase components, hooks prefixed with `use`, kebab-case directories.
13. State strategy: use Jotai atoms for local state, TanStack Query for async data, and avoid duplicated derived state in `useEffect`.
14. UI work should lean on Mantine v8 + shared theme tokens, CSS modules, responsive layouts, and no inline styles.
15. Error handling favors guard clauses, early returns, and `shared/logger` for structured logs plus user-friendly messaging.
16. Security: keep `.env` encrypted with dotenvx, rotate credentials via `./scripts/env-rotate.sh` (`pnpm env:rotate`), never hardcode secrets.
17. Reuse helpers in `services/` and `utils/` for networking/storage before creating new fetch logic.
18. Performance: default to `const`, memoize expensive selectors, lazy-load heavy code, resolve Biome warnings promptly.
19. Accessibility: ensure Mantine components include labels/aria props, keyboard focus states, and skip links where relevant.
20. Before committing, ensure lint/type/test suites are green and CI variants (`pnpm test:ci*`) run with `SKIP_ENV_VALIDATION` set via dotenvx.
