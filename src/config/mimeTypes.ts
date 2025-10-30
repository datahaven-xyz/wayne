import {
  IMAGE_MIME_TYPE,
  MIME_TYPES,
  MS_EXCEL_MIME_TYPE,
  MS_POWERPOINT_MIME_TYPE,
  MS_WORD_MIME_TYPE,
  PDF_MIME_TYPE,
} from '@mantine/dropzone';

// This list is for files you are willing to
// show INLINE in the browser (e.g., in an <img> or <embed> tag).
export const PREVIEW_MIME_TYPES = [
  MIME_TYPES.png,
  MIME_TYPES.jpeg,
  MIME_TYPES.gif,
  MIME_TYPES.webp,
  MIME_TYPES.pdf,
];

// This list includes types that are dangerous to preview.
// You should NEVER serve these with "Content-Disposition: inline".
// ALWAYS force a download with "Content-Disposition: attachment".
// https://aszx87410.github.io/beyond-xss/en/ch5/mime-sniffing/
export const DANGEROUS_PREVIEW_TYPES = [
  MIME_TYPES.svg, // Can contain <script> tags
  'text/html',
  'text/xml',
  'application/xml',
  'application/xhtml+xml',
  'text/plain', // Can be misinterpreted as HTML
  'application/json', // Can be used in script-loading attacks
];

// This list for UPLOADING is fine.
// Allow users to upload many types. The security is in how you SERVE them.
export const UPLOAD_MIME_TYPES = [
  ...IMAGE_MIME_TYPE,
  PDF_MIME_TYPE,
  MS_WORD_MIME_TYPE,
  MS_EXCEL_MIME_TYPE,
  MS_POWERPOINT_MIME_TYPE,
  MIME_TYPES.pdf,
  // You can add more types here, like:
  MIME_TYPES.csv,
  'application/zip',
  'text/plain',
  'application/json',
] as string[];
