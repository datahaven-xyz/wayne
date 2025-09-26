// ts-unused-exports:disable-next-line
export function isDefined<T>(param: T | null | undefined): param is T {
  return param !== undefined && param !== null;
}

export function isDefinedRecursive(params: unknown[]): boolean {
  return params.every((param) => {
    if (Array.isArray(param)) {
      return isDefinedRecursive(param);
    }

    if (typeof param === 'object') {
      return isDefinedRecursive(Object.values(param || {}));
    }

    return isDefined(param);
  });
}
