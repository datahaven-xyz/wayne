import { Readable } from 'node:stream';
import { createGzip } from 'node:zlib';
import { fileTypeFromStream } from 'file-type';
import mime from 'mime-types';
import { type NextRequest, NextResponse } from 'next/server';
import { getChainConfig } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { getMspAuthToken } from '@/server/utils/auth';
import { parseMspError } from '@/server/utils/msp.error';
import { MspService } from '@/services/mspService';
import { isPreviewMimeType } from '@/utils/mimeType/mimeType';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const chainKey = searchParams.get('chainKey');
    const bucketId = searchParams.get('bucketId');
    const fileKey = searchParams.get('fileKey');
    const action = searchParams.get('action');

    if (!chainKey || !bucketId || !fileKey || !action) {
      return NextResponse.json(
        {
          error:
            'Missing required query parameters: chainKey, bucketId, fileKey, action',
        },
        { status: 400 },
      );
    }

    if (action !== 'preview' && action !== 'download') {
      return NextResponse.json(
        { error: 'Invalid action. Must be "preview" or "download".' },
        { status: 400 },
      );
    }

    const chain = getChainConfig(chainKey as ChainKey);

    if (!chain) {
      return NextResponse.json({ error: 'Invalid chainKey' }, { status: 400 });
    }

    const { session } = await getMspAuthToken(chainKey as ChainKey);
    const service = await MspService.create(chain.mspUrl, async () => {
      return {
        token: session?.token ?? '',
        user: {
          address: session?.address ?? '',
        },
      };
    });

    const result = await service.downloadByKey(fileKey);
    const fileInfo = await service.getFileInfo(bucketId, fileKey);
    const filename = fileInfo.location?.split('/').pop() || fileKey;

    if (action === 'download') {
      const headers = new Headers();
      headers.set(
        'Content-Type',
        result.contentType ?? 'application/octet-stream',
      );
      headers.set('Content-Disposition', `attachment; filename="${filename}"`);
      headers.set('Content-Encoding', 'gzip');
      headers.set('Accept-Ranges', 'none');
      headers.delete('Content-Length');
      headers.delete('Content-Range');

      const gzippedStream = Readable.toWeb(
        Readable.fromWeb(
          result.stream as unknown as Parameters<typeof Readable.fromWeb>[0],
        ).pipe(createGzip({ level: 6 })),
      ) as unknown as ReadableStream;

      return new NextResponse(gzippedStream, { status: 200, headers });
    }

    // action === 'preview'
    const fileTypeFromName = mime.lookup(filename);
    if (!fileTypeFromName || !isPreviewMimeType(fileTypeFromName)) {
      return NextResponse.json(
        { error: 'Invalid file type (from name). Preview is not allowed.' },
        { status: 400 },
      );
    }

    const [streamForFileType, streamForResponse] = result.stream.tee();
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

      responseBody = Readable.toWeb(
        Readable.fromWeb(
          streamForResponse as unknown as Parameters<
            typeof Readable.fromWeb
          >[0],
        ).pipe(createGzip({ level: 6 })),
      ) as unknown as ReadableStream;
    }

    return new NextResponse(responseBody, { status: 200, headers });
  } catch (error) {
    console.error('❌ /api/dt/ request failed', error);
    const { status, message } = parseMspError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
