// Import file-type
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

    const [fileResponse, fileInfo] = await Promise.all([
      mspService.downloadByKey(client, fileKey),
      mspService.getFileInfo(client, bucketId, fileKey),
    ]);

    console.log('[preview] downloadByKey = ');
    console.log(fileResponse);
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
    const [streamForFileType, streamForResponse] = fileResponse.stream.tee();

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

    const headers = new Headers();
    headers.set('Content-Type', detectedMime);
    if (fileInfo.size != null) {
      headers.set('Content-Length', String(fileInfo.size));
    }
    if (fileResponse.contentRange) {
      headers.set('Content-Range', fileResponse.contentRange);
    }
    headers.set('Content-Disposition', `inline; filename="${filename}"`);
    console.log(
      '[preview] response headers',
      Object.fromEntries(headers.entries()),
    );

    return new NextResponse(streamForResponse, {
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
