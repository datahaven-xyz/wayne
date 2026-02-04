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
  IconGif,
  IconJson,
  IconMarkdown,
  IconPhoto,
} from '@tabler/icons-react';
import type { DappFile } from '@/services/mspService/types';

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
  '.gif': IconGif,
  '.webp': IconPhoto,
} as const;

export const getIconForMimeType = (file: DappFile) => {
  const foundExtension = Object.keys(extensionToIcon).find((extension) =>
    file.name.endsWith(extension),
  );

  const IconComponent =
    extensionToIcon[foundExtension as keyof typeof extensionToIcon] || IconFile;
  return IconComponent;
};
