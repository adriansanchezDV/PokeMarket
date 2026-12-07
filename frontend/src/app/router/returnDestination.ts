import { parsePath, type Path } from 'react-router';

const returnOrigin = 'https://pokemarket.invalid';
const unsafeCharacters = /[\\\s\p{Cc}]/u;

export function getReturnDestination(state: unknown): string | undefined {
  if (!state || typeof state !== 'object' || !('from' in state)) return;
  const from = state.from;
  if (typeof from !== 'string' || !from.startsWith('/') || from.startsWith('//')) return;

  const { pathname = '', search = '', hash = '' } = parsePath(from);
  if (unsafeCharacters.test(from) || /%(?:2f|5c)/i.test(pathname)) return;

  const normalized = new URL(pathname, returnOrigin);
  if (normalized.origin !== returnOrigin || normalized.pathname.startsWith('//')) return;

  try {
    const decoded = decodeURIComponent(normalized.pathname);
    if (unsafeCharacters.test(decoded) || /^\/(?:login|register)\/*$/i.test(decoded)) return;
  } catch {
    return;
  }

  return normalized.pathname + search + hash;
}

export function returnState({ pathname, search, hash }: Path) {
  return { from: pathname + search + hash };
}
