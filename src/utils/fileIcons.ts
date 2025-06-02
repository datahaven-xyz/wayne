import {
  IconFile,
  IconFileText,
  IconFileTypeJpg,
  IconFileTypePng,
  IconFileZip,
  IconPdf,
} from '@tabler/icons-react';

const mimeTypeToIcon = {
  'image/png': IconFileTypePng,
  'image/jpeg': IconFileTypeJpg,
  'image/jpg': IconFileTypeJpg,
  'application/pdf': IconPdf,
  'application/zip': IconFileZip,
  'application/x-zip-compressed': IconFileZip,
  'text/plain': IconFileText,
} as const;

export const getIconForMimeType = (mimeType: string) => {
  const IconComponent =
    mimeTypeToIcon[mimeType as keyof typeof mimeTypeToIcon] || IconFile;
  return IconComponent;
};
