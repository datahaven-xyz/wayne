# SDK Integration Guide

Wayne integrates with two SDK layers:

- `@storagehub-sdk/core` for on-chain StorageHub actions.
- `@storagehub-sdk/msp-client` for MSP (Managed Storage Provider) APIs.

This document explains how the integration is structured and where to look
when changing SDK behavior.

## StorageHub SDK (On-Chain)

The StorageHub SDK is wrapped in `src/services/storageHubService.ts` and used
through hooks in `src/hooks/dataHaven/storageHub`.

Key usage:

- `StorageHubClient` is created via `storageHubService.createClient`.
- `createBucket`, `issueStorageRequest`, `deleteBucket`, and `deleteFile`
  are the main on-chain actions.

Chain configuration comes from `src/config/chains.config.ts` and
`src/config/endpoints.ts`, including the HTTP RPC and contract addresses.

### Storage Request

The storage request flow is implemented in
`src/hooks/dataHaven/storageHub/useStorageRequest/useStorageRequest.ts`:

1. Compute a file fingerprint via `src/utils/storage-hub/computeFingerprint.ts`.
2. Submit the request using `storageHubService.issueStorageRequest`.
3. Track confirmation with `useWaitForTxAndConfirm`.

## MSP SDK (Off-Chain)

The MSP client is wrapped in `src/services/mspService` and used through hooks
in `src/hooks/dataHaven/msp`.

Key usage:

- `mspService.createClient` connects to the MSP base URL.
- `mspService.getBucketList`, `getFileList`, `uploadFile`, `downloadByKey`,
  and `getFileInfo` provide file and bucket operations.

MSP base URLs are defined in `src/config/endpoints.ts` (per chain), and
resolved via the chain config used in `useMspClient`.

## Auth and Sessions

- MSP authentication uses SIWE helpers in `src/services/mspService/auth.ts`.
- Session tokens are stored in the app and attached to MSP requests through the
  `SessionProvider` passed to `MspClient.connect`.

## API Routes and Downloads

Downloads and previews are proxied via Next.js API routes in `src/app/api`.
These routes:

- Validate MSP auth with server-side helpers.
- Translate SDK errors into user-friendly responses.
- Provide a stable file download path for the UI.

## Updating SDK Versions

1. Update versions in `package.json`.
2. Review SDK changelogs for breaking changes.
3. Validate bucket creation, storage requests, upload, download, and delete
   flows in a test environment.
