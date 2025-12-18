// Import file-type

import { Readable } from 'node:stream';
import { createGzip } from 'node:zlib';
import { fileTypeFromStream } from 'file-type';
import mime from 'mime-types';
import { type NextRequest, NextResponse } from 'next/server';
import { getChainConfig } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { getMspAuthToken } from '@/server/utils/auth';
import { parseMspError } from '@/server/utils/msp.error';
import { mspService } from '@/services/mspService';
import { isPreviewMimeType } from '@/utils/mimeType/mimeType';

export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/[chainKey]/[bucketId]/files/[fileKey]/preview'>,
) {
  try {
    const { chainKey, bucketId, fileKey } = await ctx.params;
    const chain = getChainConfig(chainKey as ChainKey);

    if (!chain) {
      return NextResponse.json({ error: 'Invalid chainKey' }, { status: 400 });
    }

    const { session } = await getMspAuthToken(chainKey as ChainKey);
    const client = await mspService.createClient(chain.mspUrl, async () => {
      return {
        token: session?.token ?? '',
        user: {
          address: session?.address ?? '',
        },
      };
    });

    const result = await mspService.downloadByKey(client, fileKey);
    console.log('[preview] downloadByKey = ');
    console.log(result);
    const fileInfo = await mspService.getFileInfo(client, bucketId, fileKey);
    console.log('[preview] getFileInfo = ');
    console.log(fileInfo);

    const filename = fileInfo.location?.split('/').pop() || fileKey;

    // --- Validation Step 1: Check MIME type from filename ---
    const fileTypeFromName = mime.lookup(filename);
    if (!fileTypeFromName || !isPreviewMimeType(fileTypeFromName)) {
      return NextResponse.json(
        { error: 'Invalid file type (from name). Preview is not allowed.' },
        { status: 400 },
      );
    }

    // --- Validation Step 2: Check MIME type from stream content ---
    // Tee the stream to use it for detection and for the response
    const [streamForFileType, streamForResponse] = result.stream.tee();

    // Detect the *actual* file type from the stream content
    const fileTypeResult = await fileTypeFromStream(streamForFileType);
    const actualMime = fileTypeResult?.mime;

    if (!actualMime || !isPreviewMimeType(actualMime)) {
      return NextResponse.json(
        { error: 'Invalid file type. Preview is not allowed.' },
        { status: 400 },
      );
    }

    const detectedMime = actualMime || fileTypeFromName;
    const isVideo = detectedMime?.startsWith('video/');

    const headers = new Headers();
    headers.set('Content-Type', detectedMime);
    headers.set('Content-Disposition', `inline; filename="${filename}"`);
    let responseBody: ReadableStream = streamForResponse;

    if (!isVideo) {
      headers.set('Content-Encoding', 'gzip');
      headers.delete('Content-Length');
      headers.delete('Content-Range');
      headers.set('Accept-Ranges', 'none');
      headers.set('X-DH-Compression', 'gzip');
      responseBody = Readable.toWeb(
        Readable.fromWeb(
          streamForResponse as unknown as Parameters<
            typeof Readable.fromWeb
          >[0],
        ).pipe(createGzip({ level: 6 })),
      ) as unknown as ReadableStream;
    }

    return new NextResponse(responseBody, {
      status: 200,
      headers,
    });
    // biome-ignore lint/suspicious/noExplicitAny: no type
  } catch (error: any) {
    console.error('❌ Preview by ID failed', error);
    const { status, message } = parseMspError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
