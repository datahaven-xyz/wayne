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

## Reporting Issues

Use the GitHub issue templates for bug reports and feature requests.

## Security

For security vulnerabilities, please follow `SECURITY.md` and report privately.
