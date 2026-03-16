// src/models/Cart.ts

export interface CartItem {
  id       : string;
  name     : string;
  price    : number;
  image    : string;
  quantity : number;
  size     : string;
}

// ─── Voucher ────────────────────────────────────────────────────────────────
export type VoucherType = "percent" | "fixed";

export interface Voucher {
  type     : VoucherType;
  value    : number;
  minOrder?: number;          // tối thiểu đơn hàng (nếu có)
  desc     : string;
}

/** Bảng voucher toàn hệ thống (key = mã code) */
export type VoucherMap = Record<string, Voucher>;
