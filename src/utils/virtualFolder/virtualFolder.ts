// 'first/second/third/this-should-stay'
// => ['first/second/third', 'first/second', 'first', 'first/second/third/this-should-stay']
export function getVirtualFoldersToRemove(path: string) {
  const parts = path.split('/');

  const result = parts
    .map((_, index) => {
      return parts.slice(0, parts.length - index).join('/');
    })
    .filter(Boolean);

  return result;
}
