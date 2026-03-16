
export function getParam(key: string): string | null {
  return new URLSearchParams(window.location.search).get(key);
}

/**
 * Lấy param số nguyên, trả về NaN nếu không hợp lệ.
 */
export function getIntParam(key: string): number {
  const raw = getParam(key);
  return raw !== null ? parseInt(raw, 10) : NaN;
}
