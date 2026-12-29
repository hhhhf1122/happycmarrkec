const KEY = 'happycore-from';

/** Remembers, for this visit, that the visitor came from MarocSphere (?utm_source=marocsphere). */
export function rememberOrigin(search: string) {
  if (new URLSearchParams(search).get('utm_source') !== 'marocsphere') return;
  try {
    sessionStorage.setItem(KEY, 'MarocSphere');
  } catch {}
}

export function visitOrigin(): string {
  try {
    return sessionStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
}
