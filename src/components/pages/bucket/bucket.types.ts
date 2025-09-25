export type Bucket = {
  id: string;
  name: string;
  modifiedAt: number;
  createdAt: number;
};

export type BucketFile = {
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
