import {
  getAddressFromMessage,
  getChainIdFromMessage,
  verifySignature as reownVerifySignature,
  type SIWESession,
} from '@reown/appkit-siwe';
import type { NextAuthConfig } from 'next-auth';
import credentialsProvider from 'next-auth/providers/credentials';
import { env } from '@/env';
import { mspService } from '@/services/dhSdkService';

declare module 'next-auth' {
  interface Session extends SIWESession {
    address: string;
    chainId: number;
    mspToken?: string; // Current chain MSP token
    mspTokens?: Record<number, string>; // All MSP tokens keyed by chainId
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

        console.log('\x1b[34m[NextAuth][authorize] start\x1b[0m');
        const address = getAddressFromMessage(message);
        const chainId = getChainIdFromMessage(message);
        // For MSP token storage, use a fixed chain id for now
        const effectiveChainId = 1289;

        const isValid = await reownVerifySignature({
          address,
          message,
          signature,
          chainId,
          projectId,
        });

        if (isValid) {
          // Also verify with MSP API to get the token using mock client
          const client = await mspService.createMockClient();
          const mspResponse = await mspService.verifySignature(
            client,
            message,
            signature,
          );

          console.log(
            '\x1b[34m████████████████████▓▓▒▒░ config.ts:71 ░▒▒▓▓████████████████████\x1b[0m',
          );
          console.log('* mspResponse = ');
          console.log(mspResponse);
          console.log(
            '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
          );

          return {
            // Use a stable 3-part id so we can reliably parse it later
            id: `user:${effectiveChainId}:${address}`,
            address,
            chainId: effectiveChainId,
            mspToken: (mspResponse as { token?: string })?.token,
          } as {
            id: string;
            address: string;
            chainId: number;
            mspToken?: string;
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
    maxAge: 60 * 60 * 24, // 1 day // ! TODO: Check this when there will an MSP
  },
  callbacks: {
    jwt({ token, user }) {
      console.log('\x1b[34m[NextAuth][jwt][in]\x1b[0m', {
        sub: token.sub,
        hasUser: !!user,
        mspTokens: (token as unknown as { mspTokens?: Record<number, string> })
          .mspTokens,
      });
      // When user is present, this is the sign-in flow. Merge MSP token by chain.
      if (user && typeof user === 'object') {
        const u = user as unknown as {
          chainId?: number;
          mspToken?: string;
          address?: string;
        };
        const chainId = typeof u.chainId === 'number' ? u.chainId : undefined;
        const mspToken =
          typeof u.mspToken === 'string' ? u.mspToken : undefined;
        const address = typeof u.address === 'string' ? u.address : undefined;

        const existing =
          (token as unknown as { mspTokens?: Record<number, string> })
            .mspTokens ?? {};
        const nextTokens = { ...existing } as Record<number, string>;
        if (chainId && mspToken) {
          nextTokens[chainId] = mspToken;
        }

        (token as unknown as { mspTokens?: Record<number, string> }).mspTokens =
          nextTokens;
        (token as unknown as { address?: string }).address = address;
        (token as unknown as { chainId?: number }).chainId = chainId;
      }

      console.log('\x1b[34m[NextAuth][jwt][out]\x1b[0m', {
        sub: token.sub,
        address: (token as unknown as { address?: string }).address,
        chainId: (token as unknown as { chainId?: number }).chainId,
        mspTokens: (token as unknown as { mspTokens?: Record<number, string> })
          .mspTokens,
      });

      return token;
    },
    session({ session, token }) {
      const t = token as unknown as {
        address?: string;
        chainId?: number;
        mspTokens?: Record<number, string>;
      };
      session.address = t.address ?? session.address;
      session.chainId =
        typeof t.chainId === 'number' ? t.chainId : session.chainId;
      if (t.mspTokens) {
        session.mspTokens = t.mspTokens;
        if (typeof session.chainId === 'number') {
          session.mspToken = t.mspTokens[session.chainId];
        }
      }

      console.log('\x1b[34m[NextAuth][session]\x1b[0m', session);
      return session;
    },
  },
} satisfies NextAuthConfig;
