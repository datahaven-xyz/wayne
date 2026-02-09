# Wayne Dapp

Wayne is the DataHaven web app for managing storage buckets, uploading files, and interacting with the StorageHub network through a wallet-first experience.

## Screenshots

![Wayne Dapp - UI Overview](docs/screenshots/wayne-dapp-screenshot.svg)

![Wayne Dapp - Logo](public/images/logo-white.svg)

## What this project does

- Create and manage StorageHub buckets.
- Upload, download, and delete files through MSP (Managed Storage Provider) APIs.
- Submit on-chain storage requests and confirmations via StorageHub smart contracts.
- Use a wallet connection flow (Reown AppKit + Wagmi) for authentication and signing.

## Local development

### Prerequisites

- Node.js `22.x` or `24.x` (see `.nvmrc` for the pinned version).
- `pnpm` (see `package.json` `packageManager`).
- Optional: Docker for running a local Storage Hub stack.

### Setup

```bash
pnpm install
```

```bash
cp .env.example .env
```

Update the required values in `.env` (see `.env.example` for the full list).

```bash
pnpm run dev
```

The app runs at `http://localhost:3002`.

### dotenvx notes

This project uses `dotenvx` to load environment variables. A plain `.env` works out of the box. If you want to encrypt `.env`, follow the `dotenvx` documentation and make sure your encryption keys are available in your environment.

## Local Storage Hub (optional)

To test against a local Storage Hub:

1. Clone the Storage Hub repository: <https://github.com/Moonsong-Labs/storage-hub>
2. `cd test`
3. `pnpm install`
4. Pull the docker images and start the chain:

```bash
docker pull --platform linux/amd64 moonsonglabs/storage-hub:latest && \
docker tag moonsonglabs/storage-hub:latest storage-hub:local && \
docker pull --platform linux/amd64 moonsonglabs/storage-hub-msp-backend:latest && \
docker tag moonsonglabs/storage-hub-msp-backend:latest sh-msp-backend:local && \
pnpm docker:start:solochain-evm:initialised
```

Then set `NEXT_PUBLIC_LOCAL_CHAIN_ENABLED=true` and run `pnpm run dev`.

## Architecture

- Frontend: Next.js App Router with Mantine UI and Jotai state.
- SDK layer: StorageHub SDK for on-chain actions; MSP client for off-chain file operations.
- Data fetching: TanStack React Query.

See:

- `docs/ARCHITECTURE.md` for the full system overview.
- `docs/SDK.md` for StorageHub and MSP integration details.

## Scripts

- `pnpm run lint:fix` for formatting and linting.
- `pnpm run typecheck` for TypeScript checks.
- `pnpm run test` for Vitest (local).
- `pnpm run playwright:test` for end-to-end tests.

## Contributing

Read `CONTRIBUTING.md` before opening a PR. Be sure to follow the Code of Conduct (`CODE_OF_CONDUCT.md`) and Security Policy (`SECURITY.md`).

> **Note for external contributors:** Some CI workflows require secrets and
> infrastructure managed by the DataHaven team. See the "CI for External
> Contributors" section in `CONTRIBUTING.md` for details on which checks may be
> skipped when running from a fork.

## Security

- **Secret scanning** -- [gitleaks](https://github.com/gitleaks/gitleaks) runs
  in CI and as a local pre-commit hook to prevent accidental secret commits.
- **Dependency updates** -- Dependabot is enabled for both npm packages and
  GitHub Actions.
- **Vulnerability reporting** -- See `SECURITY.md` for responsible disclosure
  instructions.

## Release checklist

For public releases, follow `docs/RELEASE_CHECKLIST.md`.

## License

This repository is released under the MIT License. See `LICENSE`.
