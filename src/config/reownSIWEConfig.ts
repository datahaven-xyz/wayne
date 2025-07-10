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
