'use client';

import { useEffect, useRef } from 'react';

// biome-ignore lint/suspicious/noExplicitAny: ?????
const usePrevious = (value: any, initialValue: any): any => {
  const ref = useRef(initialValue);

  useEffect(() => {
    ref.current = value;
  });

  return ref.current;
};

// ! this hook is useful to debug dependencies changes
// ts-unused-exports:disable-next-line
export const useEffectDebugger = (
  // biome-ignore lint/suspicious/noExplicitAny: ?????
  effectHook: any,
  // biome-ignore lint/suspicious/noExplicitAny: ?????
  dependencies: any,
  dependencyNames = [],
  // biome-ignore lint/suspicious/noExplicitAny: ?????
): any => {
  const previousDeps = usePrevious(dependencies, []);

  const changedDeps = dependencies.reduce(
    // biome-ignore lint/suspicious/noExplicitAny: ?????
    (acc: any, dependency: any, index: any) => {
      if (dependency !== previousDeps[index]) {
        const keyName = dependencyNames[index] || index;

        return {
          // biome-ignore lint/performance/noAccumulatingSpread: ?????
          ...acc,
          [keyName]: {
            before: previousDeps[index],
            after: dependency,
          },
        };
      }

      return acc;
    },
    {},
  );

  if (Object.keys(changedDeps).length) {
    console.log('[use-effect-debugger] ', changedDeps);
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: not needed
  useEffect(effectHook, [...dependencies]);
};
