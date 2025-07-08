'use client';

import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { IconDownload, IconLock, IconLockOpen } from '@tabler/icons-react';
import sodium from 'libsodium-wrappers';
import { useState } from 'react';
import { FileDropZone } from '../FileDropZone/FileDropZone';

interface EncryptedFile {
  encryptedData: Uint8Array;
  nonce: Uint8Array;
  originalName: string;
  salt: Uint8Array;
}

export const FileEncryptPoc = () => {
  const [encryptedFile, setEncryptedFile] = useState<EncryptedFile | null>(
    null,
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [password, setPassword] = useState('');
  const [fileToEncrypt, setFileToEncrypt] = useState<File | null>(null);
  const [fileToDecrypt, setFileToDecrypt] = useState<File | null>(null);

  // Initialize sodium
  const initSodium = async () => {
    console.log('Initializing sodium...');
    await sodium.ready;
    console.log('Sodium initialized successfully');

    // Debug what's actually available in sodium
    console.log('Sodium object keys:', Object.keys(sodium));
    console.log('Sodium ready state:', sodium.ready);

    // Check for specific functions
    // console.log('Available functions:', {
    //   randombytes_buf: typeof sodium.randombytes_buf,
    //   crypto_secretbox_easy: typeof sodium.crypto_secretbox_easy,
    //   crypto_secretbox_open_easy: typeof sodium.crypto_secretbox_open_easy,
    //   crypto_generichash: typeof sodium.crypto_generichash,
    // });

    // Check for constants
    // console.log('Available constants:', {
    //   crypto_secretbox_NONCEBYTES: sodium.crypto_secretbox_NONCEBYTES,
    //   crypto_secretbox_KEYBYTES: sodium.crypto_secretbox_KEYBYTES,
    //   crypto_generichash_BYTES: sodium.crypto_generichash_BYTES,
    //   crypto_generichash_BYTES_MIN: sodium.crypto_generichash_BYTES_MIN,
    //   crypto_generichash_BYTES_MAX: sodium.crypto_generichash_BYTES_MAX,
    // });

    if (!sodium.crypto_secretbox_NONCEBYTES) {
      throw new Error('Sodium constants not available after initialization');
    }
  };

  // Generate key from password using crypto_generichash
  const deriveKey = async (
    password: string,
    salt: Uint8Array,
  ): Promise<Uint8Array> => {
    console.log('Deriving key from password with salt length:', salt.length);
    await initSodium();

    // Check if crypto_generichash function exists
    if (typeof sodium.crypto_generichash !== 'function') {
      console.error('crypto_generichash function not available');
      console.log(
        'Available crypto functions:',
        Object.keys(sodium).filter((key) => key.includes('crypto')),
      );
      throw new Error('crypto_generichash function not available in sodium');
    }

    // Use crypto_generichash for key derivation
    const keyLength = sodium.crypto_secretbox_KEYBYTES || 32;

    console.log('Using key derivation parameters:', {
      keyLength,
      passwordLength: password.length,
      saltLength: salt.length,
    });

    // Create a combined input: password + salt
    const passwordBytes = new TextEncoder().encode(password);
    const combinedInput = new Uint8Array(passwordBytes.length + salt.length);
    combinedInput.set(passwordBytes, 0);
    combinedInput.set(salt, passwordBytes.length);

    console.log('Combined input length:', combinedInput.length);

    // Use crypto_generichash to derive the key
    const key = sodium.crypto_generichash(keyLength, combinedInput);
    console.log('Key derived successfully, length:', key.length);
    return key;
  };

  // Encrypt file
  const encryptFile = async (
    file: File,
    password: string,
  ): Promise<EncryptedFile> => {
    console.log('Starting file encryption...');
    console.log('File details:', {
      name: file.name,
      size: file.size,
      type: file.type,
    });
    console.log('Password provided:', !!password);

    await initSodium();

    // Ensure constants are available
    if (!sodium.crypto_secretbox_NONCEBYTES) {
      throw new Error('Sodium constants not available');
    }

    // Use a fixed salt size of 32 bytes (standard for Argon2)
    const SALT_SIZE = 32;
    const salt = sodium.randombytes_buf(SALT_SIZE);
    console.log('Generated salt, length:', salt.length);

    const key = await deriveKey(password, salt);
    const nonce = sodium.randombytes_buf(sodium.crypto_secretbox_NONCEBYTES);
    console.log('Generated nonce, length:', nonce.length);

    const fileBuffer = await file.arrayBuffer();
    const fileData = new Uint8Array(fileBuffer);
    console.log('File data converted to Uint8Array, length:', fileData.length);

    const encryptedData = sodium.crypto_secretbox_easy(fileData, nonce, key);
    console.log(
      'File encrypted successfully, encrypted data length:',
      encryptedData.length,
    );

    const result = {
      encryptedData,
      nonce,
      originalName: file.name,
      salt,
    };

    console.log('Encryption completed, returning result');
    return result;
  };

  // Decrypt file
  const decryptFile = async (
    encryptedFile: EncryptedFile,
    password: string,
  ): Promise<File> => {
    console.log('Starting file decryption...');
    console.log('Encrypted file details:', {
      originalName: encryptedFile.originalName,
      encryptedDataLength: encryptedFile.encryptedData.length,
      nonceLength: encryptedFile.nonce.length,
      saltLength: encryptedFile.salt.length,
    });

    await initSodium();

    console.log(
      'Using salt for decryption, length:',
      encryptedFile.salt.length,
    );

    const key = await deriveKey(password, encryptedFile.salt);

    console.log('Attempting to decrypt data...');
    const decryptedData = sodium.crypto_secretbox_open_easy(
      encryptedFile.encryptedData,
      encryptedFile.nonce,
      key,
    );
    console.log(
      'Decryption successful, decrypted data length:',
      decryptedData.length,
    );

    const result = new File([decryptedData], encryptedFile.originalName);
    console.log('Created decrypted file:', result.name);
    return result;
  };

  // Handle file drop for encryption
  const handleEncryptDrop = (files: File[]) => {
    console.log('--------------handleEncryptDrop------------------');
    console.log('Files dropped for encryption:', files);
    console.log('Password available:', !!password);

    if (files.length === 0) {
      console.log('No files provided for encryption');
      return;
    }

    const file = files[0];
    if (!file) {
      console.log('No file found in files array');
      return;
    }

    console.log('Setting file to encrypt:', file.name);
    setFileToEncrypt(file);
  };

  // Handle file drop for decryption
  const handleDecryptDrop = (files: File[]) => {
    console.log('--------------handleDecryptDrop------------------');
    console.log('Files dropped for decryption:', files);
    console.log('Password available:', !!password);

    if (files.length === 0) {
      console.log('No files provided for decryption');
      return;
    }

    const file = files[0];
    if (!file) {
      console.log('No file found in files array');
      return;
    }

    console.log('Setting file to decrypt:', file.name);
    setFileToDecrypt(file);
  };

  // Handle encrypt button click
  const handleEncryptClick = async () => {
    console.log('--------------handleEncryptClick------------------');
    console.log('Encrypt button clicked');
    console.log('File to encrypt:', fileToEncrypt);
    console.log('Password available:', !!password);

    if (!fileToEncrypt || !password) {
      console.log('Missing file or password for encryption');
      return;
    }

    setIsProcessing(true);
    try {
      console.log('Starting encryption process...');
      const encrypted = await encryptFile(fileToEncrypt, password);
      console.log('Encryption completed, setting encrypted file');
      setEncryptedFile(encrypted);
      console.log('Encrypted file set successfully');
    } catch (error) {
      console.error('Encryption failed:', error);
    } finally {
      setIsProcessing(false);
      console.log('Encryption process finished');
    }
  };

  // Handle decrypt button click
  const handleDecryptClick = async () => {
    console.log('--------------handleDecryptClick------------------');
    console.log('Decrypt button clicked');
    console.log('File to decrypt:', fileToDecrypt);
    console.log('Password available:', !!password);

    if (!fileToDecrypt || !password) {
      console.log('Missing file or password for decryption');
      return;
    }

    setIsProcessing(true);
    try {
      console.log('Starting decryption process...');

      // Initialize sodium first
      await initSodium();

      // Ensure constants are available
      if (!sodium.crypto_secretbox_NONCEBYTES) {
        throw new Error('Sodium constants not available');
      }

      const SALT_SIZE = 32;
      const arrayBuffer = await fileToDecrypt.arrayBuffer();
      const data = new Uint8Array(arrayBuffer);
      console.log('File loaded, data length:', data.length);

      // Parse the encrypted file format
      // Format: [salt(32)][nonce(24)][nameLength(4)][name][encryptedData]
      let offset = 0;

      const salt = data.slice(offset, offset + SALT_SIZE);
      offset += SALT_SIZE;
      console.log('Extracted salt, length:', salt.length);
      console.log('Extracted salt bytes:', Array.from(salt));

      const nonce = data.slice(
        offset,
        offset + sodium.crypto_secretbox_NONCEBYTES,
      );
      offset += sodium.crypto_secretbox_NONCEBYTES;
      console.log('Extracted nonce, length:', nonce.length);

      const nameLength = new DataView(data.buffer, offset, 4).getUint32(
        0,
        true,
      );
      offset += 4;
      console.log('Extracted name length:', nameLength);

      const nameBytes = data.slice(offset, offset + nameLength);
      offset += nameLength;
      console.log('Extracted name bytes, length:', nameBytes.length);

      const encryptedData = data.slice(offset);
      const originalName = new TextDecoder().decode(nameBytes);
      console.log('Extracted original name:', originalName);
      console.log('Extracted encrypted data, length:', encryptedData.length);

      const encryptedFileData: EncryptedFile = {
        encryptedData,
        nonce,
        originalName,
        salt, // Include the extracted salt
      };

      const decryptedFile = await decryptFile(encryptedFileData, password);

      // Download the decrypted file
      console.log('Creating download for decrypted file...');
      const url = URL.createObjectURL(decryptedFile);
      const a = document.createElement('a');
      a.href = url;
      a.download = decryptedFile.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      console.log('Decrypted file download initiated');
    } catch (error) {
      console.error('Decryption failed:', error);
    } finally {
      setIsProcessing(false);
      console.log('Decryption process finished');
    }
  };

  // Download encrypted file
  const downloadEncryptedFile = async () => {
    console.log('--------------downloadEncryptedFile------------------');
    console.log('Download button clicked');
    console.log('Encrypted file available:', !!encryptedFile);

    if (!encryptedFile) {
      console.log('No encrypted file to download');
      return;
    }

    await initSodium();

    // Ensure constants are available
    if (!sodium.crypto_secretbox_NONCEBYTES) {
      throw new Error('Sodium constants not available');
    }

    // Use the salt from the encrypted file instead of generating a new one
    const nameBytes = new TextEncoder().encode(encryptedFile.originalName);
    const nameLength = nameBytes.length;

    const totalSize =
      encryptedFile.salt.length +
      sodium.crypto_secretbox_NONCEBYTES +
      4 +
      nameLength +
      encryptedFile.encryptedData.length;

    console.log('Creating combined file with total size:', totalSize);
    console.log('Components:', {
      saltSize: encryptedFile.salt.length,
      nonceSize: sodium.crypto_secretbox_NONCEBYTES,
      nameLengthSize: 4,
      nameSize: nameLength,
      encryptedDataSize: encryptedFile.encryptedData.length,
    });

    // Debug: Log the salt being written to the file
    console.log('Salt being written to file:', Array.from(encryptedFile.salt));

    const combinedData = new Uint8Array(totalSize);
    let offset = 0;

    // Write salt (use the salt from encryptedFile)
    combinedData.set(encryptedFile.salt, offset);
    offset += encryptedFile.salt.length;

    // Write nonce
    combinedData.set(encryptedFile.nonce, offset);
    offset += sodium.crypto_secretbox_NONCEBYTES;

    // Write name length
    new DataView(combinedData.buffer, offset, 4).setUint32(0, nameLength, true);
    offset += 4;

    // Write name
    combinedData.set(nameBytes, offset);
    offset += nameLength;

    // Write encrypted data
    combinedData.set(encryptedFile.encryptedData, offset);

    const blob = new Blob([combinedData as unknown as BlobPart], {
      type: 'application/octet-stream',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${encryptedFile.originalName}.encrypted`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log('Encrypted file download initiated');
  };

  return (
    <Stack gap="lg" p="md">
      <Title order={2}>File Encryption/Decryption POC</Title>

      <Text size="sm" c="dimmed">
        Enter a password to encrypt/decrypt files securely using libsodium
        (NaCl).
      </Text>

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => {
          console.log('Password changed, length:', e.target.value.length);
          setPassword(e.target.value);
        }}
        style={{
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '14px',
          width: '100%',
          maxWidth: '300px',
        }}
      />

      <Group gap="lg" align="flex-start">
        {/* Encryption Section */}
        <Stack gap="md" style={{ flex: 1 }}>
          <Title order={4}>
            <IconLock size={20} style={{ marginRight: '8px' }} />
            Encrypt File
          </Title>
          <FileDropZone
            title="Drop file to encrypt"
            description="Drag and drop any file here to encrypt it"
            onDrop={handleEncryptDrop}
            onReject={() => {
              console.log('Files rejected for encryption');
            }}
            accept={undefined}
            maxSize={50 * 1024 ** 2}
            disabled={isProcessing}
          />
          {fileToEncrypt && (
            <Text size="sm" c="green">
              File ready: {fileToEncrypt.name}
            </Text>
          )}
          <Button
            leftSection={<IconLock size={16} />}
            onClick={handleEncryptClick}
            variant="filled"
            color="blue"
            disabled={!fileToEncrypt || !password || isProcessing}
          >
            Encrypt File
          </Button>
          {encryptedFile && (
            <Button
              leftSection={<IconDownload size={16} />}
              onClick={downloadEncryptedFile}
              variant="filled"
              color="green"
            >
              Download Encrypted File
            </Button>
          )}
        </Stack>

        {/* Decryption Section */}
        <Stack gap="md" style={{ flex: 1 }}>
          <Title order={4}>
            <IconLockOpen size={20} style={{ marginRight: '8px' }} />
            Decrypt File
          </Title>
          <FileDropZone
            title="Drop encrypted file to decrypt"
            description="Drag and drop an encrypted file here to decrypt it"
            onDrop={handleDecryptDrop}
            onReject={() => {
              console.log('Files rejected for decryption');
            }}
            accept={undefined}
            maxSize={50 * 1024 ** 2}
            disabled={isProcessing}
          />
          {fileToDecrypt && (
            <Text size="sm" c="green">
              File ready: {fileToDecrypt.name}
            </Text>
          )}
          <Button
            leftSection={<IconLockOpen size={16} />}
            onClick={handleDecryptClick}
            variant="filled"
            color="orange"
            disabled={!fileToDecrypt || !password || isProcessing}
          >
            Decrypt File
          </Button>
        </Stack>
      </Group>

      {isProcessing && (
        <Text size="sm" c="blue" ta="center">
          Processing... Please wait.
        </Text>
      )}
    </Stack>
  );
};
