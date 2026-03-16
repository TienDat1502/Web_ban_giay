import type { CartItem } from "./Cart.js";
export type ShippingMethod = "standard" | "express" | "superfast";
export declare const SHIPPING_FEES: Record<ShippingMethod, number>;
export interface Customer {
    name: string;
    phone: string;
    email: string;
    address: string;
}
export interface Order {
    _id?: string;
    orderNumber: string;
    customer: Customer;
    items: CartItem[];
    total: string;
    payment: string;
    shipping: ShippingMethod;
    status: string;
    date: string;
}
//# sourceMappingURL=Order.d.ts.map