import type { CartItem } from "../models/Cart.js";
export declare class CartService {
    private static instance;
    static getInstance(): CartService;
    getCart(): CartItem[];
    saveCart(cart: CartItem[]): void;
    addItem(productId: number | string, quantity?: number, size?: string): Promise<string | null>;
    changeQuantity(id: number | string, size: string, delta: number): Promise<void>;
    removeItem(id: number | string, size: string): Promise<void>;
    clearCart(): void;
    getSubtotal(): number;
    getTotalQuantity(): number;
    applyVoucher(code: string): {
        discount: number;
        desc: string;
    } | {
        error: string;
    };
}
//# sourceMappingURL=CartService.d.ts.map