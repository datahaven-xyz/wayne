// src/utils/siweMessage.ts

export interface MspNonceResponse {
  message: string;
  nonce: string;
}

/**
 * Parses and normalizes the SIWE message from the MSP API response.
 * Ensures correct newlines and trims whitespace.
 */
export function parseMspSiweMessage(msp: MspNonceResponse): string {
  // Remove any leading/trailing whitespace and normalize newlines
  return msp.message.trim().replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}
