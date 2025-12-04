// ts-unused-exports:disable-next-line
export function isWindowDefined(): boolean {
  return typeof window !== 'undefined';
}

// ! THIS IS NOT USED BUT I WANT TO KEEP IT FOR REFERENCE
// ts-unused-exports:disable-next-line
export function isEthereumDefined(): boolean {
  return isWindowDefined() && typeof window.ethereum !== 'undefined';
}
