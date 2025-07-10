// siweConfig.ts

import { createSIWEConfig, formatMessage } from '@reown/appkit-siwe';
import { getSession, signIn, signOut } from 'next-auth/react';
import { reownNetworkIDs } from '@/config/reownWagmiConfig';
import { fetchNonce } from '@/shared/services/MspAuth/MspAuth';

export const siweConfig = createSIWEConfig({
  getMessageParams: async () => ({
    domain: typeof window !== 'undefined' ? window.location.host : '',
    uri: typeof window !== 'undefined' ? window.location.origin : '',
    chains: reownNetworkIDs,
    statement:
      'Please sign with your account to access the Main Storage Provider',
  }),

  createMessage: ({ address, ...args }) => formatMessage(args, address),

  getNonce: async (address?: string) => {
    if (!address) {
      throw new Error('Address is required!');
    }

    try {
      // Use the first chain ID from reownNetworkIDs as default
      const chainId = reownNetworkIDs[0] || 1289;
      const { nonce } = await fetchNonce(address, chainId);
      return nonce; // Return only the nonce, not the full message
    } catch (error) {
      console.error('Failed to fetch nonce:', error);
      throw new Error('Failed to get authentication nonce');
    }
  },

  getSession: async () => {
    const session = await getSession();

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:38 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* session = ');
    console.log(session);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    if (
      !session ||
      typeof session.address !== 'string' ||
      typeof session.chainId !== 'number'
    ) {
      return null;
    }
    return {
      address: session.address,
      chainId: session.chainId,
    };
  },

  verifyMessage: async ({ message, signature }) => {
    try {
      // Use NextAuth signIn to verify the message
      const result = await signIn('credentials', {
        message,
        signature,
        redirect: false,
      });

      return result?.ok === true;
    } catch (error) {
      console.error('Signature verification failed:', error);
      return false;
    }
  },

  signOut: async () => {
    try {
      await signOut({ redirect: false });
      return true;
    } catch (error) {
      console.error('Sign out failed:', error);
      return false;
    }
  },
});
