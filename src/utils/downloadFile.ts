'use client';

import type { DownloadResult, FileEntry } from '@storagehub-sdk/msp-client';

export const downloadFile = async (
  data: DownloadResult,
  fileInfo: FileEntry,
) => {
  try {
    const blob = await new Response(data.stream).blob();
    const typedBlob = data.contentType
      ? blob.slice(0, blob.size, data.contentType)
      : blob;
    const url = URL.createObjectURL(typedBlob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileInfo.name;
    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
    console.log('downloadByKey success');
  } catch (e) {
    console.error('Failed to download file in browser', e);
  }
};
