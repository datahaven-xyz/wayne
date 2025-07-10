import {
  getAddressFromMessage,
  getChainIdFromMessage,
  verifySignature as reownVerifySignature,
  type SIWESession,
} from '@reown/appkit-siwe';
import type { NextAuthConfig } from 'next-auth';
import credentialsProvider from 'next-auth/providers/credentials';
import { env } from '@/env';
import { verifySignature as mspVerifySignature } from '@/shared/services/MspAuth/MspAuth';

declare module 'next-auth' {
  interface Session extends SIWESession {
    address: string;
    chainId: number;
    mspToken?: string; // Add MSP token to session
  }
}

const nextAuthSecret = env.AUTH_SECRET;
const projectId = env.NEXT_PUBLIC_REOWN_PROJECT_ID;

const providers = [
  credentialsProvider({
    name: 'Ethereum',
    credentials: {
      message: {
        label: 'Message',
        type: 'text',
        placeholder: '0x0',
      },
      signature: {
        label: 'Signature',
        type: 'text',
        placeholder: '0x0',
      },
    },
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

        const isValid = await reownVerifySignature({
          address,
          message,
          signature,
          chainId,
          projectId,
        });

        if (isValid) {
          // Also verify with MSP API to get the token
          const mspResponse = await mspVerifySignature(message, signature);

          // Return the user object with all the data that should be in the session
          return {
            id: `${chainId}:${address}`,
            address,
            chainId,
            mspToken: mspResponse?.token,
          };
        }

        return null;
      } catch (_error) {
        return null;
      }
    },
  }),
];

export const authConfig = {
  trustHost: true,
  secret: nextAuthSecret,
  providers,
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 24, // 1 day
  },
  callbacks: {
    jwt({ token, user, account }) {
      // When signing in, user object is available
      if (user) {
        token.address = user.address;
        token.chainId = user.chainId;
        token.mspToken = user.mspToken;
      }
      return token;
    },
    session({ session, token }) {
      // Add the data from the JWT token to the session
      session.address = token.address as string;
      session.chainId = token.chainId as number;
      session.mspToken = token.mspToken as string;
      return session;
    },
  },
} satisfies NextAuthConfig;
