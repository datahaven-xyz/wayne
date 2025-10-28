import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { CHAIN_CONFIGS } from '@/config/chains.config';
import { mspService } from '@/services/mspService/mspService';
import { mspAuthCookieKey } from '@/state/mspAuth/mspAuth.constants';

export const runtime = 'nodejs';

export async function GET(
  request: Request,
  context: { params: { chainKey: string } },
) {
  const intent = new URL(request.url).pathname.endsWith('/preview')
    ? 'preview'
    : 'download';

  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get('path');
    const bucketId = searchParams.get('bucketId');
    const chainKey = context.params.chainKey;

    if (!path || !bucketId) {
      return NextResponse.json(
        { error: 'Missing path or bucketId' },
        { status: 400 },
      );
    }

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

    const client = await mspService.createClient(chain.mspUrl);
    if (token) client.setToken(token);

    const result = await mspService.downloadByLocation(client, bucketId, path);

    const headers = new Headers();
    headers.set(
      'Content-Type',
      result.contentType ?? 'application/octet-stream',
    );
    headers.set(
      'Content-Disposition',
      intent === 'preview' ? 'inline' : 'attachment',
    );
    if (result.contentLength != null)
      headers.set('Content-Length', String(result.contentLength));
    if (result.contentRange) headers.set('Content-Range', result.contentRange);

    return new NextResponse(result.stream as unknown as ReadableStream, {
      status: 200,
      headers,
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Download/Preview by path failed', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
// export async function GET(
//   request: Request,
//   context: { params: { chainKey: string } },
// ) {
//   const intent = new URL(request.url).pathname.endsWith('/preview')
//     ? 'preview'
//     : 'download';

//   try {
//     const { searchParams } = new URL(request.url);
//     const path = searchParams.get('path');
//     const bucketId = searchParams.get('bucketId');
//     const chainKey = context.params.chainKey;

//     if (!path || !bucketId) {
//       return NextResponse.json(
//         { error: 'Missing path or bucketId' },
//         { status: 400 },
//       );
//     }

//     const chain = CHAIN_CONFIGS.get(chainKey as unknown as never);
//     if (!chain) {
//       return NextResponse.json({ error: 'Invalid chainKey' }, { status: 400 });
//     }

//     const cookieStore = await cookies();
//     const authCookie = cookieStore.get(mspAuthCookieKey)?.value;
//     let token: string | undefined;
//     if (authCookie) {
//       try {
//         const parsed = JSON.parse(authCookie) as Record<
//           string,
//           { token: string }
//         >;
//         token = parsed?.[chainKey]?.token;
//       } catch {
//         // ignore
//       }
//     }

//     const client = await mspService.createClient(chain.mspUrl);
//     if (token) client.setToken(token);

//     const result = await mspService.downloadByLocation(client, bucketId, path);

//     const headers = new Headers();
//     headers.set(
//       'Content-Type',
//       result.contentType ?? 'application/octet-stream',
//     );
//     headers.set(
//       'Content-Disposition',
//       intent === 'preview' ? 'inline' : 'attachment',
//     );
//     if (result.contentLength != null)
//       headers.set('Content-Length', String(result.contentLength));
//     if (result.contentRange) headers.set('Content-Range', result.contentRange);

//     return new NextResponse(result.stream as unknown as ReadableStream, {
//       status: 200,
//       headers,
//     });
//   } catch (error) {
//     // eslint-disable-next-line no-console
//     console.error('Download/Preview by path failed', error);
//     return NextResponse.json({ error: 'Failed' }, { status: 500 });
//   }
// }
