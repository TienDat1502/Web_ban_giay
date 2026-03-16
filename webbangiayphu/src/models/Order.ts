  // src/models/Order.ts

  import type { CartItem } from "./Cart.js";

  // ─── Shipping ───────────────────────────────────────────────────────────────
  export type ShippingMethod = "standard" | "express" | "superfast";

  export const SHIPPING_FEES: Record<ShippingMethod, number> = {
    standard  : 30_000,
    express   : 50_000,
    superfast : 80_000,
  };

  // ─── Customer ───────────────────────────────────────────────────────────────
  export interface Customer {
    name    : string;
    phone   : string;
    email   : string;
    address : string;
  }

  // ─── Order (lưu vào localStorage sau khi đặt hàng) ─────────────────────────
  export interface Order {
    _id?: string;        //
  orderNumber : string;
  customer    : Customer;
  items       : CartItem[];
  total       : string;
  payment     : string;
  shipping    : ShippingMethod;
  status      : string; // Thêm trường này để OrderHistoryController có thể đọc
  date        : string;
  }
