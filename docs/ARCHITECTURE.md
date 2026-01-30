# Architecture Overview

Wayne is a Next.js App Router application that provides a wallet-first UI for
StorageHub buckets and MSP-backed file operations. The architecture is split
into a UI layer, an SDK integration layer, and shared domain services.

## High-Level Structure

- `src/app`: Next.js routes, layouts, and API handlers.
- `src/components`: UI components, page content, and modals.
- `src/hooks`: Data access hooks for MSP and StorageHub.
- `src/services`: Integration layer for MSP and StorageHub SDKs.
- `src/state`: Jotai atoms and derived state.
- `src/utils`: Shared helpers (storage-hub fingerprinting, formatting, routes).

## Data Flow

1. **User actions** start in UI components (e.g. bucket list, file upload modal).
2. **Hooks** coordinate data fetching and mutations with TanStack React Query.
3. **Services** wrap SDK calls to normalize errors and map responses.
4. **SDKs** handle on-chain (StorageHub) and off-chain (MSP) operations.

## StorageHub (On-Chain) Layer

- `src/services/storageHubService.ts` wraps `@storagehub-sdk/core`.
- Buckets and storage requests are created on-chain with `StorageHubClient`.
- File deletion also uses a StorageHub transaction.

### Storage Request Flow

1. Compute file fingerprint and size in `useStorageRequest`.
2. Submit a storage request with `storageHubService.issueStorageRequest`.
3. Wait for on-chain confirmation with `useWaitForTxAndConfirm`.

## MSP (Off-Chain) Layer

- `src/services/mspService` wraps `@storagehub-sdk/msp-client`.
- MSP calls handle file upload/download and metadata queries.
- Session handling is routed through MSP auth helpers in
  `src/services/mspService/auth.ts`.

### File Upload Flow

1. Create a storage request (on-chain) with `useStorageRequest`.
2. Upload file bytes to MSP with `useUploadFile` + `mspService.uploadFile`.
3. UI refreshes lists via React Query invalidation.

## API Routes

The app exposes API routes under `src/app/api` to proxy MSP access for
downloads and previews while enforcing auth and parsing MSP errors.

## State Management

- Jotai atoms in `src/state` provide lightweight shared state.
- React Query handles server state, caching, and retries.

## Tests

- Unit and integration tests use Vitest.
- End-to-end coverage uses Playwright (see `tests/e2e`).
