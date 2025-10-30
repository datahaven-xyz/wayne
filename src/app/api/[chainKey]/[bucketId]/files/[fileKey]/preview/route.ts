// <<< ADDED: Import file-type
// Note: file-type is an ESM-only package.

// <<< ADDED: Import PassThrough from Node.js 'stream'
import { PassThrough } from 'node:stream';
import { fileTypeFromStream } from 'file-type';
import mime from 'mime-types';
import { type NextRequest, NextResponse } from 'next/server';
import { CHAIN_CONFIGS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { getMspAuthToken } from '@/server/utils/auth';
import { mspService } from '@/services/mspService';
import { isPreviewMimeType } from '@/utils/mimeType/mimeType';

export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/[chainKey]/[bucketId]/files/[fileKey]/preview'>,
) {
  try {
    const { chainKey, bucketId, fileKey } = await ctx.params;
    const chain = CHAIN_CONFIGS.get(chainKey as ChainKey);
    if (!chain) {
      return NextResponse.json({ error: 'Invalid chainKey' }, { status: 400 });
    }

    //////////////////////////////////////////////////////////////
    // TODO: ALl this has to be removed later...
    const { token, user } = await getMspAuthToken(chainKey as ChainKey);
    const client = await mspService.createClient(chain.mspUrl, async () => {
      return {
        token: token ?? '',
        user: {
          address: user.address ?? '',
        },
      };
    });
    //////////////////////////////////////////////////////////////

    const result = await mspService.downloadByKey(client, fileKey);
    const fileInfo = await mspService.getFileInfo(client, bucketId, fileKey);

    const filename = fileInfo.location?.split('/').pop() || fileKey;

    // <<< ADDED: Get the original stream (assuming it's a Node.js Readable)
    const originalStream = result.stream as NodeJS.ReadableStream;

    // <<< ADDED: Create two PassThrough streams to "tee" the original
    const validationStream = new PassThrough();
    const responseStream = new PassThrough();

    // <<< ADDED: Pipe the original stream into both PassThrough streams
    originalStream.pipe(validationStream);
    originalStream.pipe(responseStream);

    // <<< ADDED: Handle any errors on the *original* stream to stop everything
    originalStream.on('error', (err) => {
      console.error('Error during file download from MSP:', err);
      // This will destroy both piped streams, stopping the response
      validationStream.destroy(err);
      responseStream.destroy(err);
    });

    // <<< ADDED: Asynchronously detect the file type from the validation stream
    const fileType = await fileTypeFromStream(validationStream);

    // <<< ADDED: Use the detected MIME, falling back to the filename lookup
    const detectedMime =
      fileType?.mime || mime.lookup(filename) || 'application/octet-stream';

    // <<< UPDATED: Validate using the *detected* MIME type
    if (!isPreviewMimeType(detectedMime)) {
      // <<< ADDED: Stop the download if invalid
      originalStream.destroy(new Error('Invalid file type'));
      return NextResponse.json(
        { error: 'Invalid file type. Preview is not allowed.' },
        { status: 400 },
      );
    }

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ route.ts:41 ░▒▒▓▓████████████████████\x1b[0m',
    );
    // <<< UPDATED: Log the reliable detected type
    console.log('* Detected Content-Type = ');
    console.log(detectedMime);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    const headers = new Headers();
    // <<< UPDATED: Set the header with the reliable detected type
    headers.set('Content-Type', detectedMime);
    if (fileInfo.size != null) {
      headers.set('Content-Length', String(fileInfo.size));
    }
    if (result.contentRange) {
      headers.set('Content-Range', result.contentRange);
    }
    headers.set('Content-Disposition', `inline; filename="${filename}"`);

    // <<< UPDATED: Send the *responseStream* to the client.
    // This stream has the *full* data, including the magic bytes.
    return new NextResponse(responseStream as unknown as ReadableStream, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('Preview by ID failed', error);
    return NextResponse.json(
      { error: 'Failed to preview file' },
      { status: 500 },
    );
  }
}
