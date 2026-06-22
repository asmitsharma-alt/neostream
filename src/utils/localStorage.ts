/**
 * Typed localStorage helpers to reduce repetitive try/catch boilerplate.
 */

/** Read a JSON value from localStorage, trying multiple keys (for migration). */
export function loadJSON<T>(keys: string[], fallback: T): T {
  for (const key of keys) {
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        return JSON.parse(raw) as T;
      } catch {
        /* ignore malformed data */
      }
    }
  }
  return fallback;
}

/** Read a plain string from localStorage, trying multiple keys. */
export function loadString(keys: string[], fallback: string): string {
  for (const key of keys) {
    const raw = localStorage.getItem(key);
    if (raw) return raw;
  }
  return fallback;
}

/** Write a JSON value to localStorage. */
export function saveJSON(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}
