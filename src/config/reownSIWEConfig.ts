// siweConfig.ts

import { createSIWEConfig, formatMessage } from '@reown/appkit-siwe';
import { getSession, signIn, signOut } from 'next-auth/react';
import { reownNetworkIDs } from '@/config/reownWagmiConfig';
import {
  fetchNonce,
  type NonceResponse,
} from '@/shared/services/MspAuth/MspAuth';

export const siweConfig = createSIWEConfig({
  getMessageParams: async () => ({
    domain: typeof window !== 'undefined' ? window.location.host : '',
    uri: typeof window !== 'undefined' ? window.location.origin : '',
    chains: reownNetworkIDs,
    statement: 'THIS MESSAGE IS NOT FUCKING NEEDED',
  }),

  createMessage: ({ address, ...args }) => {
    const mspNonceResponse = JSON.parse(args.nonce) as NonceResponse;
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:17 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* args = ');
    console.log(args);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:30 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* mspNonceResponse = ');
    console.log(mspNonceResponse);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    // return mspNonceResponse.message;

    // Return the MSP message for signing, not the Reown formatted message
    const formattedMessage = formatMessage(
      {
        ...args,
        nonce: mspNonceResponse.nonce,
        statement: mspNonceResponse.message,
      },
      address,
    );

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:51 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* formattedMessage = ');
    console.log(formattedMessage);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    return formattedMessage;
  },

  getNonce: async (address?: string) => {
    if (!address) {
      throw new Error('Address is required!');
    }

    try {
      // Use the first chain ID from reownNetworkIDs as default
      const chainId = reownNetworkIDs[0] || 1289;

      // Call MSP API to get the actual message and nonce
      const mspNonceResponse = await fetchNonce(address, chainId);

      console.log('MSP API returned message:', mspNonceResponse.message);
      console.log('MSP API returned nonce:', mspNonceResponse.nonce);

      // Return the nonce from MSP API
      return JSON.stringify(mspNonceResponse);
    } catch (error) {
      console.error('Failed to fetch nonce from MSP API:', error);
      throw new Error('Failed to get authentication nonce from MSP');
    }
  },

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
        // For now, let's be more lenient with chainId validation
        // If chainId is 0 or undefined, use a default
        let chainId = session.chainId;
        if (!chainId || chainId === 0) {
          chainId = 1; // Default to mainnet
          console.log('Using default chainId:', chainId);
        }

        console.log('Returning valid session for SIWE:', {
          address: session.address,
          chainId: chainId,
        });

        return {
          address: session.address,
          chainId: Number(chainId),
        };
      }

      console.log('No valid session found, returning null');
      return null;
    } catch (error) {
      console.error('Error in SIWE getSession:', error);
      return null;
    }
  },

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
  },

  signOut: async () => {
    try {
      console.log('SIWE signOut called');
      await signOut({ redirect: false });
      return true;
    } catch (error) {
      console.error('SIWE Sign out failed:', error);
      return false;
    }
  },
});
