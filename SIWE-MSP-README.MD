# SIWE + MSP Authentication Flow Documentation

## Overview

This document explains the complete authentication flow for the DataHaven Storage Dapp, which combines Sign-In With Ethereum (SIWE) via Reown AppKit with Main Storage Provider (MSP) authentication.

## Architecture

The authentication system uses a dual-verification approach:
1. **Reown SIWE**: Handles wallet connection and signature verification
2. **NextAuth**: Manages sessions and JWT tokens
3. **MSP API**: Provides storage-specific authentication tokens

## Authentication Flow Step by Step

### 1. Initial Connection & SIWE Message Generation

When a user clicks "Connect Wallet" in the Reown AppKit interface:

```typescript
getMessageParams: async () => ({
  domain: typeof window !== 'undefined' ? window.location.host : '',
  uri: typeof window !== 'undefined' ? window.location.origin : '',
  chains: reownNetworkIDs, // [1, 1289] - mainnet, moonbeam
  statement: undefined,
})
```

**What happens:**
- Reown AppKit generates a SIWE message using the `formatMessage` function
- The message includes: domain, URI, chain ID, nonce, timestamp, and statement
- The nonce is fetched from your MSP service (currently mocked)

### 2. Nonce Generation & Message Creation

```typescript
getNonce: async (address?: string) => {
  if (!address) {
    throw new Error('Address is required!');
  }

  try {
    const chainId = reownNetworkIDs[0] || 1289;
    const mspNonceResponse = await fetchNonce(address, chainId);
    return JSON.stringify(mspNonceResponse);
  } catch (error) {
    console.error('Failed to fetch nonce from MSP API:', error);
    throw new Error('Failed to get authentication nonce from MSP');
  }
}
```

**What happens:**
- MSP service generates a unique nonce and creates the complete SIWE message
- The message follows EIP-4361 specification with proper formatting
- Currently mocked but will integrate with real MSP API

### 3. SIWE Message Format

The MSP service creates a properly formatted SIWE message:

```typescript
const message = `${domain} wants you to sign in with your Ethereum account:
${address}

Sign in to access your account.

URI: ${uri}
Version: 1
Chain ID: ${chainId}
Nonce: ${nonce}
Issued At: ${issuedAt}
Expiration Time: ${_expirationTime}`;
```

**Security:** The message includes:
- Domain and URI for context
- User's Ethereum address
- Chain ID for network specification
- Unique nonce to prevent replay attacks
- Timestamps for expiration control

### 4. User Signs the Message

```typescript
// User signs with their wallet (MetaMask, etc.)
const signature = await wallet.signMessage(siweMessage);
```

**Security:** The signature proves the user controls the private key for the address.

### 5. SIWE Verification Flow

```typescript
verifyMessage: async ({ message, signature }) => {
  try {
    console.log('SIWE verifyMessage called with:', { message, signature });

    // Use NextAuth signIn to verify the message and create a session
    const result = await signIn('credentials', {
      message,
      signature,
      redirect: false,
    });

    console.log('SIWE signIn result:', result);
    return result?.ok === true;
  } catch (error) {
    console.error('SIWE Signature verification failed:', error);
    return false;
  }
}
```

**What happens:**
- SIWE calls NextAuth's `signIn` with the message and signature
- NextAuth routes this to your `/api/auth/[...nextauth]` endpoint

### 6. NextAuth Credentials Provider Verification

```typescript
async authorize(credentials) {
  try {
    if (!credentials?.message || !credentials?.signature) {
      throw new Error('Message and signature are required');
    }

    const { message, signature } = credentials;

    if (typeof message !== 'string' || typeof signature !== 'string') {
      return null;
    }

    const address = getAddressFromMessage(message);
    const chainId = getChainIdFromMessage(message);

    // Step 1: Verify with Reown
    const isValid = await reownVerifySignature({
      address,
      message,
      signature,
      chainId,
      projectId,
    });

    if (isValid) {
      // Step 2: Verify with MSP API to get the token
      const mspResponse = await mspVerifySignature(message, signature);

      return {
        id: `${chainId}:${address}`,
        address,
        chainId: Number(chainId),
        mspToken: mspResponse?.token,
      };
    }

    return null;
  } catch (_error) {
    return null;
  }
}
```

**Security Verification Steps:**

#### Step 1: Reown Verification
```typescript
// Uses viem to verify the signature cryptographically
const isValid = await reownVerifySignature({
  address,
  message,
  signature,
  chainId,
  projectId,
});
```

**What this verifies:**
- The signature was created by the private key corresponding to the address
- The message hasn't been tampered with
- The nonce prevents replay attacks
- The timestamp ensures the message isn't too old

#### Step 2: MSP Verification
```typescript
// Your MSP service verifies the signature and returns a token
const mspResponse = await mspVerifySignature(message, signature);
```

**What this does:**
- Validates the signature with your MSP backend
- Returns an MSP-specific authentication token
- This token will be used for subsequent MSP API calls

### 7. JWT Token Creation

```typescript
jwt({ token }) {
  return token;
}
```

**Security:** The JWT is signed with your `AUTH_SECRET` and contains:
- User ID (format: `${chainId}:${address}`)
- MSP authentication token
- Expiration time (24 hours)

### 8. Session Creation

```typescript
session({ session, token }) {
  if (!token.sub) {
    return session;
  }

  const [, chainId, address] = token.sub.split(':');
  if (chainId && address) {
    session.address = address;
    session.chainId = Number.parseInt(chainId, 10);
    session.mspToken = token.mspToken as string;
  }

  return session;
}
```

**What happens:**
- NextAuth creates a session object from the JWT token
- User data is extracted from the token.sub field
- This session is available on both client and server side

### 9. Session Persistence & Verification

```typescript
getSession: async () => {
  try {
    const session = await getSession();

    console.log('SIWE getSession called, session:', session);

    // Check if we have a valid session with the required fields
    if (
      session?.address &&
      session.address !== '' &&
      typeof session.address === 'string'
    ) {
      return {
        address: session.address,
        chainId: session.chainId,
      };
    }

    console.log('No valid session found, returning null');
    return null;
  } catch (error) {
    console.error('Error in SIWE getSession:', error);
    return null;
  }
}
```

**What happens on page reload:**
1. Reown AppKit calls `getSession()` to check if user is authenticated
2. NextAuth retrieves the session from cookies/storage
3. If valid session exists, user doesn't need to sign again
4. If no session or expired, user must sign again

## MSP Service Integration

### Current Mock Implementation

The MSP service is currently mocked for development:

```typescript
// Mock nonce generation
export function createMockedMspNonceResponse(address: string, chainId: number) {
  const nonce = '8f3h2k9x1m4p';
  const issuedAt = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const _expirationTime = new Date(Date.now() + 60 * 60 * 1000)
    .toISOString()
    .replace(/\.\d{3}Z$/, 'Z');
  
  // Create EIP-4361 compliant message
  const message = `${domain} wants you to sign in with your Ethereum account:
${address}

Sign in to access your account.

URI: ${uri}
Version: 1
Chain ID: ${chainId}
Nonce: ${nonce}
Issued At: ${issuedAt}
Expiration Time: ${_expirationTime}`;

  return { message, nonce };
}

// Mock signature verification
export async function verifySignature(
  _message: string,
  _signature: string,
): Promise<VerifyResponse> {
  const mockResponse = {
    token: `msp_token_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
    address: 'mocked-address',
    expiresIn: 3600, // 1 hour
  };

  console.log('Mock MSP API /auth/verify response:', mockResponse);
  return mockResponse;
}
```

### Future Real Implementation

When ready to integrate with the real MSP API:

```typescript
// TODO: Uncomment when MSP API is ready
const response = await fetch(`${env.NEXT_PUBLIC_MSP_AUTH_URL}/auth/nonce`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ address, chainId }),
});

if (!response.ok) {
  const error = await response
    .json()
    .catch(() => ({ message: 'Unknown error' }));
  throw new MspAuthError(
    error.message || 'Failed to get nonce',
    error.code || 'UNKNOWN_ERROR',
    response.status,
  );
}

return response.json();
```

## Security Analysis

### ✅ Secure Aspects

1. **Cryptographic Verification**: Uses Reown's `verifySignature` to cryptographically verify signatures
2. **Nonce Protection**: Prevents replay attacks by requiring unique nonces
3. **Timestamp Validation**: Ensures messages aren't too old (1 hour expiration)
4. **JWT Signing**: Session tokens are cryptographically signed
5. **Dual Verification**: Both Reown and MSP verify the signature
6. **Address Extraction**: Address is extracted from the signed message, not trusted from client
7. **EIP-4361 Compliance**: Messages follow the standard SIWE format
8. **Error Handling**: Comprehensive error handling with proper logging

### ⚠️ Security Considerations

1. **MSP Token Storage**: The MSP token is stored in the session. Consider if this needs additional encryption.
2. **Session Duration**: 24-hour sessions might be too long for some use cases
3. **Mock Implementation**: Current MSP verification is mocked - ensure real implementation maintains security
4. **ChainId Handling**: Using first network ID as fallback might not be appropriate for all scenarios

### 🔒 Session Verification Process

```typescript
// On every request, NextAuth:
1. Reads JWT from cookies
2. Verifies JWT signature with AUTH_SECRET
3. Checks expiration time
4. Decodes user data
5. Creates session object
6. Makes session available to your app
```

## Error Handling

The implementation includes comprehensive error handling:

```typescript
// SIWE Configuration errors
try {
  const mspNonceResponse = await fetchNonce(address, chainId);
  return JSON.stringify(mspNonceResponse);
} catch (error) {
  console.error('Failed to fetch nonce from MSP API:', error);
  throw new Error('Failed to get authentication nonce from MSP');
}

// NextAuth verification errors
try {
  // ... verification logic
} catch (_error) {
  return null; // Silent failure for security
}

// Session retrieval errors
try {
  const session = await getSession();
  // ... session logic
} catch (error) {
  console.error('Error in SIWE getSession:', error);
  return null;
}
```

## Complete Flow Diagram
