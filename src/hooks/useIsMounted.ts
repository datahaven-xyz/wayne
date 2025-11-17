import { useEffect, useState } from 'react';

// ts-unused-exports:disable-next-line
export function useIsMounted(): boolean {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return isMounted;
}
