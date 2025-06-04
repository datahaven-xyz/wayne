import { env } from '@/env';
import {
  type SIWESession,
  getAddressFromMessage,
  getChainIdFromMessage,
  verifySignature,
} from '@reown/appkit-siwe';
import type { NextAuthConfig } from 'next-auth';
import credentialsProvider from 'next-auth/providers/credentials';

declare module 'next-auth' {
  interface Session extends SIWESession {
    address: string;
    chainId: number;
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
        if (!credentials?.message) {
          throw new Error('SiweMessage is undefined');
        }
        const { message, signature } = credentials;

        if (typeof message !== 'string' || typeof signature !== 'string') {
          return null;
        }

        const address = getAddressFromMessage(message);
        const chainId = getChainIdFromMessage(message);

        const isValid = await verifySignature({
          address,
          message,
          signature,
          chainId,
          projectId,
        });

        if (isValid) {
          return {
            id: `${chainId}:${address}`,
          };
        }

        return null;
      } catch (e) {
        return null;
      }
    },
  }),
];

export const authConfig = {
  trustHost: true, // https://authjs.dev/reference/core#trusthost
  // https://next-auth.js.org/configuration/providers/oauth
  secret: nextAuthSecret,
  providers,
  session: {
    strategy: 'jwt',
    // maxAge: 60 * 60 * 24, // 1 day
    maxAge: 5, // 1 day
  },
  callbacks: {
    session({ session, token }) {
      if (!token.sub) {
        return session;
      }

      const [, chainId, address] = token.sub.split(':');
      if (chainId && address) {
        session.address = address;
        session.chainId = Number.parseInt(chainId, 10);
      }

      return session;
    },
  },
} satisfies NextAuthConfig;
