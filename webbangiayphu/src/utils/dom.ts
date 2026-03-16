
export function getElement<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id) as T | null;
  if (!el) {
    throw new Error(`[DOM] Không tìm thấy element #${id}`);
  }
  return el;
}

/** querySelector + null-check */
export function querySelector<T extends HTMLElement = HTMLElement>(
  selector: string,
  parent: ParentNode = document
): T {
  const el = parent.querySelector<T>(selector);
  if (!el) {
    throw new Error(`[DOM] Không tìm thấy element '${selector}'`);
  }
  return el;
}

/** querySelectorAll → Array (tiện hơn NodeList) */
export function querySelectorAll<T extends HTMLElement = HTMLElement>(
  selector: string,
  parent: ParentNode = document
): T[] {
  return Array.from(parent.querySelectorAll<T>(selector));
}
