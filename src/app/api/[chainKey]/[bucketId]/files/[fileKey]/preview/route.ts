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
    const fileTypeFromName = mime.lookup(filename);

    if (fileTypeFromName && !isPreviewMimeType(fileTypeFromName)) {
      return NextResponse.json(
        { error: 'Invalid file type. Preview is not allowed.' },
        { status: 400 },
      );
    }

    const detectedMime = fileTypeFromName as string;

    const headers = new Headers();
    headers.set('Content-Type', detectedMime);
    if (fileInfo.size != null) {
      headers.set('Content-Length', String(fileInfo.size));
    }
    if (result.contentRange) {
      headers.set('Content-Range', result.contentRange);
    }
    headers.set('Content-Disposition', `inline; filename="${filename}"`);
    console.log(
      '[preview] response headers',
      Object.fromEntries(headers.entries()),
    );

    // Send the Web ReadableStream as the response body
    return new NextResponse(result.stream, {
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
