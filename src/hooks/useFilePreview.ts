import { useEffect, useState } from 'react';

export function useFilePreview(
  file: File,
  isPreviewable: boolean,
): string | null {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isPreviewable) {
      setPreviewUrl(null);
      return undefined;
    }

    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl(nextUrl);

    return () => {
      URL.revokeObjectURL(nextUrl);
    };
  }, [file, isPreviewable]);

  return previewUrl;
}
