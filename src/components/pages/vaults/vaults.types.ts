export type Vault = {
  id: number;
  name: string;
  modifiedAt: number;
  createdAt: number;
};

export type VaultFile = {
  id: number;
  name: string;
  size: number;
  mimeType: string;
  expirationDate: number;
  transactionId: string;
  uploadedAt: number;
  lastModified: number;
  storedAt: number;
  cid: string;
};
