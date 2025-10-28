import { cookies } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';
import { CHAIN_CONFIGS } from '@/config/chains.config';
import { mspService } from '@/services/mspService/mspService';
import { mspAuthCookieKey } from '@/state/mspAuth/mspAuth.constants';

export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/[chainKey]/files/[fileKey]'>,
) {
  try {
    const { chainKey, fileKey } = await ctx.params;

    const chain = CHAIN_CONFIGS.get(chainKey as unknown as never);
    if (!chain) {
      return NextResponse.json({ error: 'Invalid chainKey' }, { status: 400 });
    }

    const cookieStore = await cookies();
    const authCookie = cookieStore.get(mspAuthCookieKey)?.value;
    let token: string | undefined;
    if (authCookie) {
      try {
        const parsed = JSON.parse(authCookie) as Record<
          string,
          { token: string }
        >;
        token = parsed?.[chainKey]?.token;
      } catch {
        // ignore
      }
    }

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ route.ts:36 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* token = ');
    console.log(token);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    const client = await mspService.createClient(chain.mspUrl);
    if (token) client.setToken(token);

    const result = await mspService.downloadByKey({ client, fileKey });

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ route.ts:50 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* result = ');
    console.log(result);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    return NextResponse.json('test', { status: 200 });

    // const headers = new Headers();
    // headers.set(
    //   'Content-Type',
    //   result.contentType ?? 'application/octet-stream',
    // );
    // if (result.contentLength != null)
    //   headers.set('Content-Length', String(result.contentLength));
    // if (result.contentRange) headers.set('Content-Range', result.contentRange);
    // headers.set('Content-Disposition', 'attachment');

    // return new NextResponse(result.stream as unknown as ReadableStream, {
    //   status: 200,
    //   headers,
    // });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Download by ID failed', error);
    return NextResponse.json(
      { error: 'Failed to download file' },
      { status: 500 },
    );
  }
}
