export interface MspAuthSession {
  token: string;
  address: string;
  expiresAt: number;
}

export interface MspAuthDecodedToken {
  address: string;
  exp: number;
  iat: number;
}
