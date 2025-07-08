# FileEncryptPoc Component

A React component that provides client-side file encryption and decryption using libsodium (NaCl) cryptographic library.

## Overview

This component implements a secure file encryption/decryption system with the following features:

- **Password-based encryption** using strong cryptographic algorithms
- **Drag-and-drop interface** for easy file handling
- **Self-contained encrypted files** with embedded metadata
- **Client-side processing** - no data sent to servers
- **Authenticated encryption** ensuring both confidentiality and integrity

## Cryptographic Implementation

### **Algorithms Used**

#### **1. Key Derivation Function (KDF)**
- **Algorithm**: `crypto_generichash` (BLAKE2b)
- **Purpose**: Converts user passwords into cryptographic keys
- **Process**: 
  - Combines password bytes + 32-byte random salt
  - Uses BLAKE2b hash function to generate a 32-byte key
  - Salt prevents rainbow table attacks

#### **2. Symmetric Encryption**
- **Algorithm**: `crypto_secretbox_easy` (XSalsa20-Poly1305)
- **Purpose**: Encrypts file data with authenticated encryption
- **Process**:
  - Uses XSalsa20 stream cipher for encryption
  - Poly1305 MAC for authentication and integrity verification
  - 24-byte random nonce for each encryption operation

### **Security Features**

- **Salt Generation**: 32-byte cryptographically secure random salt per file
- **Nonce Generation**: 24-byte random nonce per encryption operation
- **Authenticated Encryption**: Ensures both confidentiality and integrity
- **Key Derivation**: Secure password-to-key conversion with salt
- **File Format**: Self-contained encrypted files with embedded metadata

## Salt Handling and Persistence

### **How Salt Works**

The salt is a **32-byte random value** generated for each encryption operation. Here's how it's handled:

#### **Salt Generation and Storage**
1. **During Encryption**: A random salt is generated and used to derive the encryption key
2. **During File Creation**: The salt is embedded as the first 32 bytes of the encrypted file
3. **During Decryption**: The salt is extracted from the encrypted file and used to derive the same key

#### **Why Salt is Important**
- **Prevents Rainbow Table Attacks**: Even identical passwords produce different keys due to different salts
- **Ensures Uniqueness**: Each encryption operation uses a unique salt, so identical files encrypted with the same password produce different encrypted outputs
- **Self-Contained**: The salt is stored within the encrypted file, making it portable and shareable

#### **Salt Persistence Across Sessions**

**Question**: "If the salt is random and I reload the page between encryption and decryption, can I still decrypt the file?"

**Answer**: **Yes!** The salt is **not lost** because it's stored within the encrypted file itself.

**Example Scenario**:
1. **Encrypt a file** with password "mypassword123" → random salt `[123, 45, 67, ...]` is generated and stored in the file
2. **Reload the page** → salt is "forgotten" from memory
3. **Decrypt the same file** with "mypassword123" → salt `[123, 45, 67, ...]` is read from the file
4. **Decryption succeeds** because the same salt + password produces the same key

#### **Code Example**
```typescript
// During encryption (salt is random and stored)
const salt = sodium.randombytes_buf(32); // e.g., [123, 45, 67, ...]
const key = deriveKey("mypassword123", salt);

// During decryption (salt is read from file)
const saltFromFile = data.slice(0, 32); // Same: [123, 45, 67, ...]
const key = deriveKey("mypassword123", saltFromFile); // Same key!
```

#### **Why Random Salt is Secure**
- ✅ **Same password** produces **different keys** for different files
- ✅ **Rainbow table attacks** are prevented
- ✅ **Identical files** produce **different encrypted outputs**
- ✅ **Salt is preserved** in the file for decryption

## File Format Structure

```
[salt(32 bytes)][nonce(24 bytes)][nameLength(4 bytes)][filename][encryptedData]
```

This format allows encrypted files to be shared and decrypted without needing separate metadata files.

## Function Reference

### **Core Functions**

#### **`initSodium()`**
**Purpose**: Initialize the libsodium cryptographic library
**Steps**:
1. Wait for sodium to be ready (loads WebAssembly modules)
2. Validate that required constants are available
3. Log initialization status for debugging

#### **`deriveKey(password, salt)`**
**Purpose**: Convert user password into a cryptographic key
**Steps**:
1. Initialize sodium library
2. Convert password string to bytes using UTF-8 encoding
3. Concatenate password bytes + salt bytes
4. Use BLAKE2b hash function (`crypto_generichash`) to create a 32-byte key
5. Return the derived key

#### **`encryptFile(file, password)`**
**Purpose**: Encrypt a file with password-based encryption
**Steps**:
1. Initialize sodium library
2. Generate 32-byte random salt using cryptographically secure RNG
3. Generate 24-byte random nonce using cryptographically secure RNG
4. Derive encryption key from password + salt
5. Convert file to byte array
6. Encrypt file data using XSalsa20-Poly1305 (`crypto_secretbox_easy`)
7. Return encrypted data with metadata (nonce, salt, filename)

#### **`decryptFile(encryptedFile, password)`**
**Purpose**: Decrypt a previously encrypted file
**Steps**:
1. Initialize sodium library
2. Derive the same key using password + stored salt
3. Decrypt data using XSalsa20-Poly1305 (`crypto_secretbox_open_easy`)
4. Create new File object with decrypted data and original filename
5. Return the decrypted file

### **UI Handler Functions**

#### **`handleEncryptDrop(files)`**
**Purpose**: Handle file drop for encryption
**Steps**:
1. Validate that files were dropped
2. Take the first file from the array
3. Store the file in state for later encryption

#### **`handleEncryptClick()`**
**Purpose**: Handle encryption button click
**Steps**:
1. Validate file and password are available
2. Set processing state to show loading
3. Call `encryptFile()` function
4. Store encrypted result in state
5. Handle any errors
6. Reset processing state

#### **`handleDecryptClick()`**
**Purpose**: Handle decryption button click
**Steps**:
1. Read the encrypted file as binary data
2. Parse the file format to extract:
   - 32-byte salt
   - 24-byte nonce
   - 4-byte name length
   - Variable-length filename
   - Encrypted data
3. Create `EncryptedFile` object with extracted data
4. Call `decryptFile()` function
5. Create download link and trigger file download

#### **`downloadEncryptedFile()`**
**Purpose**: Create and download encrypted file
**Steps**:
1. Calculate total file size needed
2. Create byte array to hold all components
3. Write components in specific order:
   - Salt (32 bytes)
   - Nonce (24 bytes)
   - Name length (4 bytes)
   - Filename (variable length)
   - Encrypted data (variable length)
4. Create Blob with combined data
5. Create download link and trigger file download

## Usage

### **Encryption Workflow**
1. **Drop a file** → it gets stored for encryption
2. **Enter password** → password is validated
3. **Click "Encrypt File"** → file gets encrypted with a random salt
4. **Click "Download Encrypted File"** → encrypted file with salt is downloaded

### **Decryption Workflow**
1. **Drop the encrypted file** → it gets stored for decryption
2. **Enter the same password** → password is validated
3. **Click "Decrypt File"** → file gets decrypted successfully

## Technical Specifications

- **Library**: `libsodium-wrappers` v0.7.15
- **Key Size**: 32 bytes (256 bits)
- **Salt Size**: 32 bytes (256 bits)
- **Nonce Size**: 24 bytes (192 bits)
- **Authentication**: Built-in MAC prevents tampering
- **Randomness**: Uses libsodium's cryptographically secure random number generator

## Security Considerations

✅ **Strengths**:
- Uses well-vetted cryptographic primitives
- Implements authenticated encryption
- Proper salt and nonce generation
- No known vulnerabilities in the algorithms used

⚠️ **Note**: While this implementation uses strong cryptography, the key derivation approach (BLAKE2b with simple password+salt concatenation) is not as secure as dedicated password hashing functions like Argon2 or PBKDF2. For production use, consider implementing proper password-based key derivation.

## Dependencies

```json
{
  "libsodium-wrappers": "^0.7.15",
  "@mantine/core": "^8.1.3",
  "@tabler/icons-react": "^3.34.0"
}
```

## References

### **Primary Documentation**
- **libsodium**: https://doc.libsodium.org/
- **NaCl (Networking and Cryptography library)**: https://nacl.cr.yp.to/

### **Algorithm Specifications**
- **XSalsa20**: https://cr.yp.to/snuffle/xsalsa-20110204.pdf
- **Poly1305**: https://datatracker.ietf.org/doc/html/rfc8439
- **BLAKE2b**: https://www.blake2.net/

### **Security Standards**
- **NIST Guidelines**: https://csrc.nist.gov/publications/detail/sp/800-38d/final
- **RFC 8439** (ChaCha20 and Poly1305): https://datatracker.ietf.org/doc/html/rfc8439

## License

This component is part of the storage-dapp project and follows the project's licensing terms.
