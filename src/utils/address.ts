export function ellipsis(address?: string, pre = 10, post = 8): string {
  if (!address) {
    return '';
  }

  return `${address.slice(0, pre)}...${post ? address.slice(post * -1) : ''}`;
}
