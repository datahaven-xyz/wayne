// ts-unused-exports:disable-next-line
export function isWindowDefined(): boolean {
  return typeof window !== 'undefined';
}

export function isEthereumDefined(): boolean {
  return isWindowDefined() && typeof window.ethereum !== 'undefined';
}
