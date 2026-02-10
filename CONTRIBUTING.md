## Contributing

Thanks for your interest in contributing to Wayne. This guide outlines how to
set up your environment and submit changes.

## Development Workflow

1. Fork the repository and create a branch from `main`.
2. Keep changes focused and scoped to a single topic.
3. Run linting and type checks before opening a PR:

```bash
pnpm run lint:fix
pnpm run typecheck
```

4. If your change affects behavior, add or update tests:

```bash
pnpm run test
```

5. Open a pull request using the provided template.

## Branching Guidelines

- Use descriptive branch names: `feature/add-bucket-filter`,
  `fix/msp-upload-retry`, `docs/readme-update`.
- Rebase or merge updates from `main` before requesting review.

## Commit Messages

Keep commit messages short and descriptive. Prefer the format:

- `feat: add bucket filtering`
- `fix: handle missing MSP peer IDs`
- `docs: expand SDK integration notes`

## Code Style

- TypeScript only; no `any` unless absolutely necessary.
- Prefer small, focused functions and reusable hooks.
- Follow existing file structure and naming conventions.

## CI for External Contributors

Some CI workflows rely on infrastructure managed by the DataHaven team
(self-hosted runner groups, GitHub environments, and repository secrets). If you
are contributing from a fork, the following workflows may be skipped or fail:

- **Integration tests** -- require the `sandbox` environment and
  `E2E_TEST_SEED_PHRASE` secret.
- **Playwright E2E tests** -- require `METAMASK_PASSWORD` and
  `E2E_TEST_SEED_PHRASE` secrets.
- **Smoke tests** -- scheduled workflows that run against live networks.
- **Dastardly / Observatory scans** -- require `DAPP_URL` / `SANDBOX_URL`
  variables.

The **build**, **lint**, and **unit test** workflows run on public GitHub
runners and should work on forks without any extra setup.

## Secret Scanning

This repository uses [gitleaks](https://github.com/gitleaks/gitleaks) to
prevent accidental secret commits. The check runs as a CI workflow and as a
local pre-commit hook via [lefthook](https://github.com/evilmartians/lefthook).

To install the pre-commit hook locally:

```bash
pnpm install   # lefthook installs automatically via the postinstall hook
```

If you don't have `gitleaks` installed, grab it from
<https://github.com/gitleaks/gitleaks#installing> or run `brew install gitleaks`
on macOS.

## Reporting Issues

Use the GitHub issue templates for bug reports and feature requests.

## Security

For security vulnerabilities, please follow `SECURITY.md` and report privately.
