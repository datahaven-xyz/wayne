'use client';

import { Alert, Button, Stack, Text } from '@mantine/core';
import { useEffect, useState } from 'react';

export function InstallPrompt() {
  // biome-ignore lint/suspicious/noExplicitAny: for now to test
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if it's iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(isIOSDevice);

    // Listen for the beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt,
      );
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  if (isIOS) {
    return (
      <Alert color="blue" title="Install DataHaven">
        <Text size="sm">
          To install DataHaven on your device, tap the share button and select
          "Add to Home Screen".
        </Text>
      </Alert>
    );
  }

  if (!deferredPrompt) {
    return null;
  }

  return (
    <Stack gap="sm">
      <Text size="lg" fw={500}>
        Install DataHaven
      </Text>
      <Button onClick={handleInstallClick} variant="filled">
        Install App
      </Button>
    </Stack>
  );
}
