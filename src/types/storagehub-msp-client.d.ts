declare module '@storagehub-sdk/msp-client' {
  export interface ConnectOptions {
    baseUrl: string;
    timeoutMs?: number;
    defaultHeaders?: Record<string, string>;
    fetchImpl?: typeof fetch;
  }

  export interface RangeOption {
    start: number;
    end?: number;
  }

  export interface RequestOptions {
    signal?: AbortSignal;
  }

  export interface DownloadOptions extends RequestOptions {
    range?: RangeOption;
  }

  export interface DownloadResponse {
    stream: ReadableStream;
    status: number;
    contentType: string | null;
    contentRange: string | null;
    contentLength: number | null;
  }

  export class MspClient {
    static connect(options: ConnectOptions): Promise<MspClient>;

    getHealth(options?: RequestOptions): Promise<unknown>;
    getNonce(address: string, chainId: number, options?: RequestOptions): Promise<unknown>;
    verify(message: string, signature: string, options?: RequestOptions): Promise<unknown>;

    setToken(token: string): void;
    withAuth(headers?: Record<string, string>): Record<string, string> | undefined;

    listBuckets(options?: RequestOptions): Promise<unknown>;
    getBucket(bucketId: string, options?: RequestOptions): Promise<unknown>;
    getFiles(
      bucketId: string,
      options?: RequestOptions & { path?: string },
    ): Promise<unknown>;

    uploadFile(
      bucketId: string,
      fileName: string,
      data: Blob | Uint8Array | ArrayBuffer | ReadableStream,
      options?: RequestOptions,
    ): Promise<unknown>;

    coerceToFormPart(input: Blob | Uint8Array | ArrayBuffer | string): Promise<Blob>;

    downloadByKey(
      bucketId: string,
      key: string,
      options?: DownloadOptions,
    ): Promise<DownloadResponse>;

    downloadByLocation(
      bucketId: string,
      path: string,
      options?: DownloadOptions,
    ): Promise<DownloadResponse>;
  }

  export default MspClient;
}


