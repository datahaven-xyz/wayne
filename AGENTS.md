# AGENTS
1. Cursor rule dapp-rules: TypeScript + Next + Mantine, functional components only, no classes or default exports.
2. Cursor rule reown-appkit: stick to pnpm, ensure `.env` supplies `NEXT_PUBLIC_PROJECT_ID`, never re-init Next.js scaffolding.
3. Use Node 22/24; install via `pnpm install`; wrap env-sensitive commands with `dotenvx run -f .env -- <cmd>`.
4. Local dev: `pnpm dev` (port 3002); prod build: `pnpm build`, then `pnpm preview` or `pnpm start` for serve.
5. General build/test CI: `pnpm build`, `pnpm test`, `pnpm test:unit`, `pnpm test:integration`, `pnpm test:ci*`.
6. Run a single Vitest: `SKIP_ENV_VALIDATION=true pnpm vitest path/to/file.test.ts -t "case"`.
7. Playwright e2e: `playwright install chromium --with-deps` once, then `pnpm playwright:test -- --grep "scenario"`.
8. Linting: `pnpm lint`, `pnpm lint:react`, `pnpm lint:exports`, `pnpm spell`, CSS via `pnpm stylelint` or `pnpm stylelint:fix`.
9. Types: `pnpm typecheck` (tsc --noEmit) and `pnpm typegen`; lefthook enforces before commits.
10. Formatting handled by Biome (2 spaces, ≤80 cols, single quotes, semicolons); do not add Prettier configs.
11. Imports must use tsconfig aliases (`@/...`), stay sorted, avoid default exports, and isolate side-effect modules.
12. Prefer `const`, interfaces for objects, `as const` maps, literal unions; avoid `any` unless upstream typing is missing.
13. Naming: camelCase variables, PascalCase components, kebab-case directories, hooks prefixed with `use`.
14. UI: Mantine v8 components + CSS modules, responsive theme tokens, no inline styles, honor shared theme constants.
15. State/data: Jotai atoms for local state, TanStack Query for async data, favor derived state over `useEffect`.
16. Error handling: guard clauses + early returns, user-safe copy, log operational issues via `shared/logger`.
17. Performance: prefer memoized selectors, lazy-load heavy modules, leverage dynamic imports where practical.
18. Security: keep secrets in dotenvx-managed `.env`, rotate via `pnpm env:rotate`, never hardcode credentials.
19. Networking/storage must reuse helpers in `services/` and `utils/`; avoid ad-hoc fetchers.
20. Accessibility: Mantine components need aria labels, focus states, skip links, and cross-device keyboard support.
