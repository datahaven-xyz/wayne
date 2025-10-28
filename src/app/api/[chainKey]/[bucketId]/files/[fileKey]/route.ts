import { type NextRequest, NextResponse } from 'next/server';
import { CHAIN_CONFIGS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { getMspAuthToken } from '@/server/utils/auth';
import { mspService } from '@/services/mspService/mspService';

export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/[chainKey]/[bucketId]/files/[fileKey]'>,
) {
  try {
    const { chainKey, bucketId, fileKey } = await ctx.params;
    const chain = CHAIN_CONFIGS.get(chainKey as ChainKey);

    if (!chain) {
      return NextResponse.json({ error: 'Invalid chainKey' }, { status: 400 });
    }

    const token = await getMspAuthToken(chainKey as ChainKey);
    const client = await mspService.createClient(chain.mspUrl);
    if (token) client.setToken(token);

    const result = await mspService.downloadByKey(client, fileKey);
    const fileInfo = await mspService.getFileInfo(client, bucketId, fileKey);

    const headers = new Headers();
    headers.set(
      'Content-Type',
      result.contentType ?? 'application/octet-stream',
    );
    if (fileInfo.size != null) {
      headers.set('Content-Length', String(fileInfo.size));
    }
    if (result.contentRange) {
      headers.set('Content-Range', result.contentRange);
    }
    const filename = fileInfo.location?.split('/').pop() || fileKey;
    headers.set('Content-Disposition', `attachment; filename="${filename}"`);

    return new NextResponse(result.stream as unknown as ReadableStream, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('Download by ID failed', error);
    return NextResponse.json(
      { error: 'Failed to download file' },
      { status: 500 },
    );
  }
}
