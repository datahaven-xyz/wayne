import type { FileEntry } from '@storagehub-sdk/msp-client';
import {
  IconFile,
  IconFileText,
  IconFileTypeJpg,
  IconFileTypePng,
  IconFileZip,
  IconPdf,
} from '@tabler/icons-react';

// const mimeTypeToIcon = {
//   'image/png': IconFileTypePng,
//   'image/jpeg': IconFileTypeJpg,
//   'image/jpg': IconFileTypeJpg,
//   'application/pdf': IconPdf,
//   'application/zip': IconFileZip,
//   'application/x-zip-compressed': IconFileZip,
//   'text/plain': IconFileText,
// } as const;

const extensionToIcon = {
  '.png': IconFileTypePng,
  '.jpeg': IconFileTypeJpg,
  '.jpg': IconFileTypeJpg,
  '.pdf': IconPdf,
  '.zip': IconFileZip,
  '.txt': IconFileText,
} as const;

export const getIconForMimeType = (file: FileEntry) => {
  const foundExtension = Object.keys(extensionToIcon).find((extension) =>
    file.name.endsWith(extension),
  );

  const IconComponent =
    extensionToIcon[foundExtension as keyof typeof extensionToIcon] || IconFile;
  return IconComponent;
};
