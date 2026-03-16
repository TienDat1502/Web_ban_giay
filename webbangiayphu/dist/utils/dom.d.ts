export declare function getElement<T extends HTMLElement = HTMLElement>(id: string): T;
/** querySelector + null-check */
export declare function querySelector<T extends HTMLElement = HTMLElement>(selector: string, parent?: ParentNode): T;
/** querySelectorAll → Array (tiện hơn NodeList) */
export declare function querySelectorAll<T extends HTMLElement = HTMLElement>(selector: string, parent?: ParentNode): T[];
//# sourceMappingURL=dom.d.ts.map