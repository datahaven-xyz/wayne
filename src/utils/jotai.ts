import { type Atom, atom } from 'jotai';
import { unwrap } from 'jotai/utils';

interface LoadableLoading {
  state: 'loading';
}

interface LoadableHasData<Value> {
  state: 'hasData';
  data: Value;
}

interface LoadableHasError {
  state: 'hasError';
  error: unknown;
}

export type Loadable<Value> =
  | LoadableLoading
  | LoadableHasData<Value>
  | LoadableHasError;

export function loadable<Value>(
  anAtom: Atom<Value>,
): Atom<Loadable<Awaited<Value>>> {
  const LOADING: LoadableLoading = { state: 'loading' };
  const unwrappedAtom = unwrap(anAtom, () => LOADING);

  return atom((get) => {
    try {
      const data = get(unwrappedAtom);
      if (data === LOADING) {
        return LOADING;
      }
      return { state: 'hasData', data: data as Awaited<Value> };
    } catch (error) {
      return { state: 'hasError', error };
    }
  });
}
