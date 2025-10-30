import { IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { types } from 'mime-types';

// This list is for files you are willing to
// show INLINE in the browser (e.g., in an <img> or <embed> tag).
export const PREVIEW_MIME_TYPES = [
  types.png,
  types.jpeg,
  types.gif,
  types.webp,
  types.pdf,
];

// This list includes types that are dangerous to preview.
// You should NEVER serve these with "Content-Disposition: inline".
// ALWAYS force a download with "Content-Disposition: attachment".
// https://aszx87410.github.io/beyond-xss/en/ch5/mime-sniffing/
export const DANGEROUS_PREVIEW_TYPES = [
  types.svg,
  types.html,
  types.text,
  types.xml,
  types.xhtml,
  types.plain,
  types.json,
];

// This list for UPLOADING is fine.
// Allow users to upload many types. The security is in how you SERVE them.
export const UPLOAD_MIME_TYPES = [
  ...IMAGE_MIME_TYPE,
  ...DANGEROUS_PREVIEW_TYPES, // dangerous types are allowed to upload
  types.pdf,
  types.doc,
  types.docx,
  types.xls,
  types.xlsx,
  types.ppt,
  types.pptx,
  types.csv,
  types.zip,
] as string[];
