// Helper: wrap a Node.js Readable stream into a Web ReadableStream<Uint8Array>
export function nodeToWebReadable(
  nodeStream: NodeJS.ReadableStream,
): ReadableStream<Uint8Array> {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      nodeStream.on('data', (chunk: Buffer) => {
        controller.enqueue(new Uint8Array(chunk));
      });
      nodeStream.on('end', () => controller.close());
      nodeStream.on('error', (err) => controller.error(err));
    },
  });
}

// Type guard for Web ReadableStream
export function isWebReadableStream(
  stream: ReadableStream<Uint8Array> | NodeJS.ReadableStream,
): stream is ReadableStream<Uint8Array> {
  return typeof (stream as ReadableStream<Uint8Array>).getReader === 'function';
}
