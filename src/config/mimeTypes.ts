import { types } from 'mime-types';

const VIDEO_MIME_TYPES = [
  'video/mp4', // Keep both video/mp4 and application/mp4 for compatibility
  types.mp4, // Now returns application/mp4 in mime-types v3.0.0+
  types.mov,
  types.avi,
  types.wmv,
  types.flv,
  types.mkv,
];

// This list is for files you are willing to
// show INLINE in the browser (e.g., in an <img> or <embed> tag).
export const PREVIEW_MIME_TYPES = [
  types.png,
  types.jpeg,
  types.gif,
  types.webp,
  types.pdf,
  ...VIDEO_MIME_TYPES,
];

// This list includes types that are dangerous to preview.
// You should NEVER serve these with "Content-Disposition: inline".
// ALWAYS force a download with "Content-Disposition: attachment".
// https://aszx87410.github.io/beyond-xss/en/ch5/mime-sniffing/
// const DANGEROUS_PREVIEW_TYPES = [
//   types.svg,
//   types.html,
//   types.text,
//   types.xml,
//   types.xhtml,
//   types.txt,
//   types.json,
// ];

// const AUDIO_MIME_TYPES = [
//   types.mp3,
//   types.wav,
//   types.ogg,
//   types.aac,
//   types.m4a,
// ];

// This list for UPLOADING is fine.
// Allow users to upload many types. The security is in how you SERVE them.
// export const UPLOAD_MIME_TYPES = [
//   ...PREVIEW_MIME_TYPES,
//   ...DANGEROUS_PREVIEW_TYPES, // dangerous types are allowed to upload
//   ...VIDEO_MIME_TYPES,
//   ...AUDIO_MIME_TYPES,
//   types.pdf,
//   types.doc,
//   types.docx,
//   types.xls,
//   types.xlsx,
//   types.ppt,
//   types.pptx,
//   types.csv,
//   types.zip,
// ] as string[];
