import {
  IMAGE_MIME_TYPE,
  MIME_TYPES,
  MS_EXCEL_MIME_TYPE,
  MS_POWERPOINT_MIME_TYPE,
  MS_WORD_MIME_TYPE,
  PDF_MIME_TYPE,
} from '@mantine/dropzone';
import { types } from 'mime-types';

export const PREVIEW_MIME_TYPES = [
  MIME_TYPES.png,
  MIME_TYPES.jpeg,
  MIME_TYPES.jpeg,
  MIME_TYPES.gif,
  MIME_TYPES.webp,
  MIME_TYPES.pdf,
  types.text,
  types.json,
];

console.log(
  '\x1b[34m████████████████████▓▓▒▒░ mimeTypes.ts:22 ░▒▒▓▓████████████████████\x1b[0m',
);
console.log('* PREVIEW_MIME_TYPES = ');
console.log(PREVIEW_MIME_TYPES);
console.log(
  '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
);

export const UPLOAD_MIME_TYPES = [
  ...IMAGE_MIME_TYPE,
  PDF_MIME_TYPE,
  MS_WORD_MIME_TYPE,
  MS_EXCEL_MIME_TYPE,
  MS_POWERPOINT_MIME_TYPE,
  MIME_TYPES.pdf,
] as string[];
