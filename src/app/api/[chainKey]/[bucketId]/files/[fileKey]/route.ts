import { Readable } from 'node:stream';
import { createGzip } from 'node:zlib';
import { type NextRequest, NextResponse } from 'next/server';
import { getChainConfig } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { getMspAuthToken } from '@/server/utils/auth';
import { parseMspError } from '@/server/utils/msp.error';
import { MspService } from '@/services/mspService';

export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/[chainKey]/[bucketId]/files/[fileKey]'>,
) {
  try {
    const { chainKey, bucketId, fileKey } = await ctx.params;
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

    const headers = new Headers();
    headers.set(
      'Content-Type',
      result.contentType ?? 'application/octet-stream',
    );
    const filename = fileInfo.location?.split('/').pop() || fileKey;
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

    return new NextResponse(gzippedStream, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('❌ Download by ID failed', error);
    const { status, message } = parseMspError(error);

    return NextResponse.json({ error: message }, { status });
  }
}
