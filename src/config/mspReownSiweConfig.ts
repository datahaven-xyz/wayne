import { reownNetworkIDs } from '@/config/reownWagmiConfig';
import { getNonce, verify } from '@/shared/services/MspAuth/MspAuth';
import type {
  SIWECreateMessageArgs,
  SIWESession,
  SIWEVerifyMessageArgs,
} from '@reown/appkit-siwe';
import { createSIWEConfig, formatMessage } from '@reown/appkit-siwe';
import { getSession, signOut } from 'next-auth/react';

export const mspSiweConfig = createSIWEConfig({
  getMessageParams: async () => ({
    domain: typeof window !== 'undefined' ? window.location.host : '',
    uri: typeof window !== 'undefined' ? window.location.origin : '',
    chains: reownNetworkIDs,
    statement: 'Please sign with your account',
  }),
  createMessage: ({ address, ...args }: SIWECreateMessageArgs) =>
    formatMessage(args, address),
  getNonce: async (address: string, chainId: number) => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ mspReownSiweConfig.ts:21 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* address = ');
    console.log(address);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ mspReownSiweConfig.ts:29 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* chainId = ');
    console.log(chainId);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    try {
      const response = await getNonce(address, chainId);

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ mspReownSiweConfig.ts:40 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* response = ');
      console.log(response);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );
      return response.nonce;
    } catch (error) {
      throw new Error('Failed to get nonce from MSP Auth service');
    }
  },
  getSession: async () => {
    const session = await getSession();
    if (!session) {
      return null;
    }

    // Validate address and chainId types
    if (
      typeof session.address !== 'string' ||
      typeof session.chainId !== 'number'
    ) {
      return null;
    }

    return {
      address: session.address,
      chainId: session.chainId,
    } satisfies SIWESession;
  },
  verifyMessage: async ({ message, signature }: SIWEVerifyMessageArgs) => {
    try {
      const response = await verify(message, signature);
      // Store the token in session or use it as needed
      // The token will be available in response.token
      return true;
    } catch (error) {
      return false;
    }
  },
  signOut: async () => {
    try {
      await signOut({
        redirect: false,
      });
      return true;
    } catch (error) {
      return false;
    }
  },
});
