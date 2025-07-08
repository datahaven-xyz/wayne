'use client';

import {
  Alert,
  Box,
  Button,
  Divider,
  Group,
  Paper,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { IconAlertCircle, IconLock, IconLockOpen } from '@tabler/icons-react';
import { encryptWithPublicKey } from 'eth-crypto';
import { useState } from 'react';
import { hexToString, stringToHex } from 'viem';
import { useAccount, usePublicClient, useWalletClient } from 'wagmi';

type Props = {};

export const SigningPoc = ({}: Props) => {
  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();

  const [messageToEncrypt, setMessageToEncrypt] = useState('');
  const [encryptedResult, setEncryptedResult] = useState('');
  const [messageToDecrypt, setMessageToDecrypt] = useState('');
  const [decryptedResult, setDecryptedResult] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [error, setError] = useState('');

  const handleEncrypt = async () => {
    if (!isConnected || !address || !walletClient) {
      setError('Please connect your wallet first');
      return;
    }

    if (!messageToEncrypt.trim()) {
      setError('Please enter a message to encrypt');
      return;
    }

    setIsEncrypting(true);
    setError('');

    try {
      // Get the public key from the wallet (returns base64)
      const publicKeyBase64 = await walletClient.request({
        method: 'eth_getEncryptionPublicKey',
        params: [address],
      });

      console.log('Base64 public key:', publicKeyBase64);
      console.log('Base64 length:', publicKeyBase64.length);

      // Convert base64 to hex string
      const publicKeyHex = Buffer.from(publicKeyBase64, 'base64').toString(
        'hex',
      );

      console.log('Hex public key:', publicKeyHex);
      console.log('Hex length:', publicKeyHex.length);

      // Encrypt the message using the hex public key string
      const encryptedData = await encryptWithPublicKey(
        publicKeyHex,
        messageToEncrypt,
      );

      setEncryptedResult(JSON.stringify(encryptedData, null, 2));
    } catch (err) {
      setError(
        `Encryption failed: ${err instanceof Error ? err.message : 'Unknown error'}`,
      );
    } finally {
      setIsEncrypting(false);
    }
  };

  const handleDecrypt = async () => {
    if (!isConnected || !address || !walletClient) {
      setError('Please connect your wallet first');
      return;
    }

    if (!messageToDecrypt.trim()) {
      setError('Please enter encrypted data to decrypt');
      return;
    }

    setIsDecrypting(true);
    setError('');

    try {
      // Parse the encrypted data
      const encryptedData = JSON.parse(messageToDecrypt);

      // Convert the encrypted data to hex string for the wallet
      const encryptedString = JSON.stringify(encryptedData);
      const encryptedHex = stringToHex(encryptedString);

      // Request decryption from the wallet
      const decryptedHex = await walletClient.request({
        method: 'eth_decrypt',
        params: [encryptedHex, address],
      });

      // Convert the result back to a readable string
      const decryptedMessage = hexToString(decryptedHex);

      setDecryptedResult(decryptedMessage);
    } catch (err) {
      setError(
        `Decryption failed: ${err instanceof Error ? err.message : 'Unknown error'}`,
      );
    } finally {
      setIsDecrypting(false);
    }
  };

  if (!isConnected) {
    return (
      <Box p="md">
        <Alert
          icon={<IconAlertCircle size={16} />}
          title="Wallet Not Connected"
          color="blue"
        >
          Please connect your wallet to use the encryption/decryption features.
        </Alert>
      </Box>
    );
  }

  return (
    <Box p="md">
      <Stack gap="lg">
        <Title order={2}>Encryption & Decryption Demo</Title>
        <Text size="sm" c="dimmed">
          Connected Address: {address}
        </Text>

        {error && (
          <Alert icon={<IconAlertCircle size={16} />} title="Error" color="red">
            {error}
          </Alert>
        )}

        {/* Encryption Section */}
        <Paper p="md" withBorder>
          <Stack gap="md">
            <Title order={3} size="h4">
              <Group gap="xs">
                <IconLock size={20} />
                Encrypt Message
              </Group>
            </Title>

            <TextInput
              label="Message to Encrypt"
              placeholder="Enter your secret message here..."
              value={messageToEncrypt}
              onChange={(e) => setMessageToEncrypt(e.target.value)}
            />

            <Button
              onClick={handleEncrypt}
              loading={isEncrypting}
              leftSection={<IconLock size={16} />}
              disabled={!messageToEncrypt.trim()}
            >
              Encrypt Message
            </Button>

            {encryptedResult && (
              <Box>
                <Text size="sm" fw={500} mb="xs">
                  Encrypted Result:
                </Text>
                <Textarea
                  value={encryptedResult}
                  readOnly
                  minRows={4}
                  maxRows={8}
                  styles={{
                    input: {
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    },
                  }}
                />
              </Box>
            )}
          </Stack>
        </Paper>

        <Divider />

        {/* Decryption Section */}
        <Paper p="md" withBorder>
          <Stack gap="md">
            <Title order={3} size="h4">
              <Group gap="xs">
                <IconLockOpen size={20} />
                Decrypt Message
              </Group>
            </Title>

            <Textarea
              label="Encrypted Data (JSON)"
              placeholder="Paste the encrypted JSON data here..."
              value={messageToDecrypt}
              onChange={(e) => setMessageToDecrypt(e.target.value)}
              minRows={4}
              maxRows={8}
              styles={{
                input: {
                  fontFamily: 'monospace',
                  fontSize: '12px',
                },
              }}
            />

            <Button
              onClick={handleDecrypt}
              loading={isDecrypting}
              leftSection={<IconLockOpen size={16} />}
              disabled={!messageToDecrypt.trim()}
            >
              Decrypt Message
            </Button>

            {decryptedResult && (
              <Box>
                <Text size="sm" fw={500} mb="xs">
                  Decrypted Result:
                </Text>
                <Textarea
                  value={decryptedResult}
                  readOnly
                  minRows={2}
                  maxRows={4}
                />
              </Box>
            )}
          </Stack>
        </Paper>

        {/* Information Section */}
        <Paper p="md" withBorder bg="blue.0">
          <Stack gap="xs">
            <Title order={4} size="h5">
              How it works:
            </Title>
            <Text size="sm">
              • <strong>Encryption:</strong> Your message is encrypted using
              your wallet's public key. Only the corresponding private key can
              decrypt it.
            </Text>
            <Text size="sm">
              • <strong>Decryption:</strong> The encrypted data is sent to your
              wallet (MetaMask), which uses your private key to decrypt it and
              returns the original message.
            </Text>
            <Text size="sm">
              • <strong>Security:</strong> Your private key never leaves your
              wallet. The decryption happens entirely within MetaMask.
            </Text>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
};
