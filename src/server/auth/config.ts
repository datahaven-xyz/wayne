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

        console.log('NextAuth authorize called for:', {
          address,
          chainId,
          type: typeof chainId,
        });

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

          const user = {
            id: `${chainId}:${address}`,
            address,
            chainId: Number(chainId), // Ensure chainId is a number
            mspToken: mspResponse?.token,
          };

          console.log('NextAuth authorize returning user:', user);
          console.log(
            'User chainId type:',
            typeof user.chainId,
            'value:',
            user.chainId,
          );

          return user;
        }

        return null;
      } catch (error) {
        console.error('NextAuth authorize error:', error);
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
      console.log('NextAuth JWT callback called with:', {
        token: { ...token, sub: `${token.sub?.substring(0, 50)}...` },
        user,
        account,
      });

      // When signing in, user object is available
      if (user) {
        console.log('Setting JWT token data from user:', user);
        token.address = user.address;
        token.chainId = user.chainId;
        token.mspToken = user.mspToken;
        console.log('JWT token after setting data:', {
          address: token.address,
          chainId: token.chainId,
          chainIdType: typeof token.chainId,
          mspToken: token.mspToken,
        });
      }
      return token;
    },
    session({ session, token }) {
      console.log('NextAuth session callback called with:', {
        session,
        token: {
          address: token.address,
          chainId: token.chainId,
          chainIdType: typeof token.chainId,
          mspToken: token.mspToken,
        },
      });

      // Add the data from the JWT token to the session
      session.address = token.address as string;
      session.chainId = Number(token.chainId);
      session.mspToken = token.mspToken as string;

      console.log('NextAuth session callback returning session:', session);

      return session;
    },
  },
  debug: true, // Enable debug logging
} satisfies NextAuthConfig;
