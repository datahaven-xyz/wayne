# AGENTS
1. Repo inherits `.cursor/rules/dapp-rules.mdc`: TypeScript-only, functional Mantine components, no classes, no default exports, kebab-case dirs.
2. `.cursor/rules/reown-appkit.mdc`: keep existing Next.js scaffold, configure Reown AppKit, maintain `.env` with `NEXT_PUBLIC_PROJECT_ID`.
3. Install deps with pnpm on Node 22/24; env-aware commands run via `dotenvx run -f .env -- <command>`.
4. Local dev `pnpm dev` (port 3002); prod `pnpm build` then `pnpm preview` or `pnpm start`.
5. Core lint: `pnpm lint`, `pnpm lint:react`, `pnpm lint:exports`, `pnpm stylelint`, `pnpm spell`; fix CSS via `pnpm stylelint:fix`.
6. Types/schema: `pnpm typecheck` and `pnpm typegen`; lefthook enforces both before committing.
7. Tests: `pnpm test`, `pnpm test:unit`, `pnpm test:integration`; single spec `pnpm vitest path/to/file.test.ts -t "name"`.
8. Playwright: `pnpm playwright install chromium --with-deps` then `pnpm playwright:test tests/e2e/bucketFiles.spec.ts -- --grep "scenario"`.
9. Follow pnpm workflow only; never run npm/yarn scripts or re-init dependencies.
10. Formatting via Biome (2 spaces, ≤80 cols, single quotes, semicolons); do not add Prettier.
11. Use tsconfig path aliases `@/...`; keep imports sorted, favor named exports, isolate side effects.
12. Prefer interfaces/unions, `as const` objects, zero `any`; avoid enums in favor of literal unions.
13. Variables camelCase, components PascalCase, hooks prefixed `use`, files/dirs kebab-case.
14. Default to `const`, modularize helpers, leverage custom hooks, minimize redundant `useEffect`.
15. State via Jotai atoms and TanStack Query; reuse services/utils before inventing new data clients.
16. UI with Mantine v8 + CSS modules; responsive breakpoints, no inline styles, ensure accessibility + skip links.
17. Error handling: guard clauses, early returns; log through `shared/logger` with user-friendly copy.
18. Security & performance: secrets stay in dotenvx-managed `.env` (rotate via `pnpm env:rotate`); memoize heavy selectors, lazy-load modules, fix Biome warnings.
19. Pre-push: ensure lint/type/test (incl. `pnpm test:ci*`) pass using `SKIP_ENV_VALIDATION=1 dotenvx run -f .env -- <command>`.
