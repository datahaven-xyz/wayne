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
  domain: 'localhost:3002',
  uri: 'http://localhost:3002',
  chains: [1, 1289], // mainnet, moonbeam
  statement: 'Please sign with your account to access the Main Storage Provider',
})
```

**What happens:**
- Reown AppKit generates a SIWE message using the `formatMessage` function
- The message includes: domain, URI, chain ID, nonce, timestamp, and statement
- The nonce is fetched from your MSP service (currently mocked)

### 2. User Signs the Message

```typescript
// User signs with their wallet (MetaMask, etc.)
const signature = await wallet.signMessage(siweMessage);
```

**Security:** The signature proves the user controls the private key for the address.

### 3. SIWE Verification Flow

```typescript
verifyMessage: async ({ message, signature }) => {
  // Calls NextAuth signIn with credentials
  const result = await signIn('credentials', {
    message,
    signature,
    redirect: false,
  });
  return result?.ok === true;
}
```

**What happens:**
- SIWE calls NextAuth's `signIn` with the message and signature
- NextAuth routes this to your `/api/auth/[...nextauth]` endpoint

### 4. NextAuth Credentials Provider Verification

```typescript
async authorize(credentials) {
  const { message, signature } = credentials;
  
  // Extract address and chainId from the signed message
  const address = getAddressFromMessage(message);
  const chainId = getChainIdFromMessage(message);
  
  // Step 1: Verify with Reown
  const isReownValid = await reownVerifySignature({
    address, message, signature, chainId, projectId
  });
  
  // Step 2: Verify with MSP API
  const mspResponse = await mspVerifySignature(message, signature);
  
  return {
    id: `${chainId}:${address}`,
    address,
    chainId: Number(chainId),
    mspToken: mspResponse?.token,
  };
}
```

**Security Verification Steps:**

#### Step 1: Reown Verification
```typescript
// Uses viem to verify the signature cryptographically
const isValid = await publicClient.verifyMessage({
  message,
  address: address as `0x${string}`,
  signature: signature as `0x${string}`,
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

### 5. JWT Token Creation

```typescript
jwt({ token, user }) {
  if (user) {
    // Store user data in JWT token
    token.address = user.address;
    token.chainId = user.chainId;
    token.mspToken = user.mspToken;
  }
  return token;
}
```

**Security:** The JWT is signed with your `AUTH_SECRET` and contains:
- User address and chainId
- MSP authentication token
- Expiration time (24 hours)

### 6. Session Creation

```typescript
session({ session, token }) {
  // Copy data from JWT to session
  session.address = token.address as string;
  session.chainId = Number(token.chainId);
  session.mspToken = token.mspToken as string;
  return session;
}
```

**What happens:**
- NextAuth creates a session object from the JWT token
- This session is available on both client and server side

### 7. Session Persistence & Verification

```typescript
getSession: async () => {
  const session = await getSession();
  
  if (session && session.address && session.address !== '') {
    let chainId = session.chainId;
    if (!chainId || chainId === 0) {
      chainId = 1; // Default to mainnet
    }
    
    return {
      address: session.address,
      chainId: Number(chainId),
    };
  }
  return null;
}
```

**What happens on page reload:**
1. Reown AppKit calls `getSession()` to check if user is authenticated
2. NextAuth retrieves the session from cookies/storage
3. If valid session exists, user doesn't need to sign again
4. If no session or expired, user must sign again

## Security Analysis

### ✅ Secure Aspects

1. **Cryptographic Verification**: Uses viem's `verifyMessage` to cryptographically verify signatures
2. **Nonce Protection**: Prevents replay attacks by requiring unique nonces
3. **Timestamp Validation**: Ensures messages aren't too old
4. **JWT Signing**: Session tokens are cryptographically signed
5. **Dual Verification**: Both Reown and MSP verify the signature
6. **Address Extraction**: Address is extracted from the signed message, not trusted from client

### ⚠️ Security Considerations

1. **MSP Token Storage**: The MSP token is stored in the session. Consider if this needs additional encryption.
2. **Session Duration**: 24-hour sessions might be too long for some use cases
3. **ChainId Fallback**: Using chainId=1 as fallback might not be appropriate for all scenarios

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

## Complete Flow Diagram
