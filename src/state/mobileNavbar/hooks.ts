'use client';

import { useAtom } from 'jotai';
import { useCallback } from 'react';
import { mobileNavbarAtom } from './atom'; // adjust the path if needed

export function useMobileNavbar(): {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
} {
  const [{ isOpen }, setIsOpen] = useAtom(mobileNavbarAtom);

  const open = useCallback(() => {
    setIsOpen({ isOpen: true });
  }, [setIsOpen]);

  const close = useCallback(() => {
    setIsOpen({ isOpen: false });
  }, [setIsOpen]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => ({ isOpen: !prev.isOpen }));
  }, [setIsOpen]);

  return {
    isOpen,
    open,
    close,
    toggle,
  };
}
