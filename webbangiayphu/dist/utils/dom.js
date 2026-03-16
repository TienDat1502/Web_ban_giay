export function getElement(id) {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`[DOM] Không tìm thấy element #${id}`);
    }
    return el;
}
/** querySelector + null-check */
export function querySelector(selector, parent = document) {
    const el = parent.querySelector(selector);
    if (!el) {
        throw new Error(`[DOM] Không tìm thấy element '${selector}'`);
    }
    return el;
}
/** querySelectorAll → Array (tiện hơn NodeList) */
export function querySelectorAll(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
}
//# sourceMappingURL=dom.js.map