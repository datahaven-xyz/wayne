export type WorkerResponse<T> =
  | { success: true; result: T }
  | { success: false; error: Error };

export async function runInWorker<Data, Result>(
  worker: Worker,
  data: Data,
): Promise<Result> {
  return new Promise<Result>((resolve, reject) => {
    worker.addEventListener(
      'message',
      (event: MessageEvent<WorkerResponse<Result>>) => {
        if (event.data.success) {
          resolve(event.data.result);
        } else {
          console.error('Worker error', event.data.error);
          reject(event.data.error);
        }

        worker.terminate();
      },
    );
    worker.addEventListener('error', (event: ErrorEvent) => {
      console.error('Worker error', event.message);
      reject(new Error(event.message || 'Worker error'));
      worker.terminate();
    });

    worker.postMessage(data);
  });
}
