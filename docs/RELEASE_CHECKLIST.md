# Public Release Checklist

Use this checklist when preparing a sanitized public release.

## Repository Sanitization

- [ ] Create a private backup of the full git history.
- [ ] Reset git history to a single public commit.
- [ ] Verify no secrets remain in the working tree.

## Secret Scanning

Run a scan against the sanitized working tree:

```bash
gitleaks detect --no-git --redact
```

Alternative:

```bash
trufflehog filesystem . --no-update --fail
```

## Dependency License Audit

Run a license audit and review non-compliant licenses:

```bash
pnpm dlx license-checker-rseidelsohn --summary
```

## Release Artifacts

- [ ] `README.md` updated with setup and architecture docs.
- [ ] `LICENSE`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md` present.
- [ ] Issue templates and PR template added in `.github`.
