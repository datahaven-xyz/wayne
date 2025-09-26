import type { UnsubscribePromise, VoidFn } from '@polkadot/api/types';
import type { Option, StorageKey } from '@polkadot/types';
import type { AnyTuple, Codec } from '@polkadot/types/types';
import { type RefObject, useEffect, useRef, useState } from 'react';
import { stringify } from 'superjson';
import { isDefinedRecursive } from '@/utils/common';

interface Tracker {
  fn: QueryFn | undefined | null;
  isActive: boolean;
  serializedFn: string | null;
  serializedParams: string | null;
  subscriber: VoidFn | EntriesResponse | null;
}
type TrackerRef = RefObject<Tracker>;

type EntriesResponse<K extends AnyTuple = AnyTuple> = [
  StorageKey<K>,
  unknown,
][];

type UnsubscribePromiseEntries = Promise<EntriesResponse>;

type QueryFn = (
  // biome-ignore lint/suspicious/noExplicitAny: <Allow>
  ...args: any[]
) => UnsubscribePromise | UnsubscribePromiseEntries;

type QueryInfo = {
  section: string;
  method: string;
};
type QueryFnWithInfo = QueryFn & QueryInfo;

// biome-ignore lint/suspicious/noExplicitAny: <Allow>
type TransformFn<T> = (value: any, params: any[]) => T;

type QueryResponse<T extends Codec = Codec> =
  | T
  | Option<T>
  | QueryResponse<T>[];

type Options = {
  shouldUnwrap?: boolean;
};

// biome-ignore lint/suspicious/noExplicitAny: <Allow>
function defaultTransform<T>(resp: any): T {
  return resp as T;
}

function tryToUnwrap<U extends Codec>(res: QueryResponse<U>): U | U[] {
  if (res && typeof res === 'object' && 'unwrapOrDefault' in res) {
    return res.unwrapOrDefault();
  }

  if (Array.isArray(res)) {
    return res.map((item) => tryToUnwrap(item)) as U[];
  }

  return res;
}

function subscribe<T>(
  tracker: TrackerRef,
  fn: QueryFn,
  params: unknown[],
  setValue: (value: T) => void,
  transform: TransformFn<T>,
  shouldUnwrap = true,
): void {
  unsubscribe(tracker);
  tracker.current.isActive = true;

  fn(...params, (resp: QueryResponse): void => {
    if (tracker.current.isActive) {
      setValue(transform(shouldUnwrap ? tryToUnwrap(resp) : resp, params));
    }
  })
    .then((result) => {
      tracker.current.subscriber = result;
    })
    .catch((originalError) => {
      // TODO: Improve type of QueryFn
      // biome-ignore lint/suspicious/noExplicitAny: is difficult to find a correct type from Polkadot API.
      const name = `${(fn as any).section}.${(fn as any).method}`;
      const wrappedError = new Error(`Error in useApiCall by calling ${name}`, {
        cause: originalError,
      });

      console.error(wrappedError);
    });
}

function unsubscribe(tracker: TrackerRef): void {
  tracker.current.isActive = false;

  if (
    tracker.current.subscriber &&
    typeof tracker.current.subscriber === 'function'
  ) {
    (tracker.current.subscriber as VoidFn)();
    tracker.current.subscriber = null;
  }
}
// ts-unused-exports:disable-next-line
export function useApiCall<T>(
  fn: QueryFn | undefined,
  params: unknown[] = [],
  transform: TransformFn<T> = defaultTransform,
  { shouldUnwrap }: Options = { shouldUnwrap: true },
): T | undefined {
  const transformRef = useRef(transform);
  const [value, setValue] = useState<T | undefined>();
  const tracker = useRef<Tracker>({
    fn: null,
    isActive: false,
    serializedFn: null,
    serializedParams: null,
    subscriber: null,
  });

  transformRef.current = transform;

  useEffect(() => {
    return () => unsubscribe(tracker);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: passing deps as rest arguments
  useEffect(() => {
    if (!fn || !isDefinedRecursive(params)) {
      setValue(undefined);
      tracker.current.serializedParams = null;

      return;
    }

    const { serializedFn, serializedParams, isActive } = tracker.current;
    const { section, method } = fn as QueryFnWithInfo;
    const newSerializedFn = `${section}.${method}`;
    const newSerializedParams = stringify(params);

    if (
      newSerializedFn !== serializedFn ||
      newSerializedParams !== serializedParams ||
      fn !== tracker.current.fn ||
      !isActive
    ) {
      setValue(undefined);
      tracker.current.serializedFn = newSerializedFn;
      tracker.current.serializedParams = newSerializedParams;
      tracker.current.fn = fn;

      subscribe(
        tracker,
        fn,
        params,
        setValue,
        transformRef.current,
        shouldUnwrap,
      );
    }
  }, [fn, ...params]);

  return value;
}
