import type { FileEntry } from '@storagehub-sdk/msp-client';
import {
  IconFile,
  IconFileText,
  IconFileTypeCsv,
  IconFileTypeDoc,
  IconFileTypeJpg,
  IconFileTypePdf,
  IconFileTypePng,
  IconFileTypePpt,
  IconFileTypeSvg,
  IconFileTypeXls,
  IconFileZip,
  IconJson,
  IconMarkdown,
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
  '.svg': IconFileTypeSvg,
  '.pdf': IconFileTypePdf,
  '.zip': IconFileZip,
  '.txt': IconFileText,
  '.csv': IconFileTypeCsv,
  '.xls': IconFileTypeXls,
  '.xlsx': IconFileTypeXls,
  '.doc': IconFileTypeDoc,
  '.docx': IconFileTypeDoc,
  '.ppt': IconFileTypePpt,
  '.pptx': IconFileTypePpt,
  '.json': IconJson,
  '.md': IconMarkdown,
} as const;

export const getIconForMimeType = (file: FileEntry) => {
  const foundExtension = Object.keys(extensionToIcon).find((extension) =>
    file.name.endsWith(extension),
  );

  const IconComponent =
    extensionToIcon[foundExtension as keyof typeof extensionToIcon] || IconFile;
  return IconComponent;
};
