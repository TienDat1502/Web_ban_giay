// src/models/Admin.ts
// ─── Toàn bộ types riêng cho admin panel ────────────────────────────────────

import type { Customer } from "./Order";

// ── Order status ──
export type OrderStatus = "pending" | "delivery" | "completed" | "cancel";

/** 1 đơn hàng hiển thị trong admin */
export interface AdminOrder {
  items: any;
  _id?: string;
  orderNumber: string;
  id         : string;        // "#DH1001"
  customer   : Customer;       // tên
  phone      : string;
  total      : any;        // số, format sau
  payment    : string;        // "COD" | "Chuyển khoản"
  status     : OrderStatus;
  date       : string;        // "21/01/2026"
}

// ── User / Account ──
export type UserRole = "admin" | "user";

export interface AdminUser {
  username  : string;
  email     : string;
  role      : UserRole;
  joinDate  : string;         // "10/01/2026"
}

// ── Category (admin version — có description) ──
export interface AdminCategory {
  id          : string;       // "FG"
  name        : string;       // "Sân cỏ tự nhiên"
  description : string;
}

// ── Dashboard stats ──
export interface DashboardStats {
  revenue  : number;          // tổng doanh thu
  orders   : number;
  products : number;
  members  : number;
}

// ── Tab ──
export type AdminTab = "dashboard" | "orders" | "products" | "categories" | "accounts";

export const TAB_TITLES: Record<AdminTab, string> = {
  dashboard  : "Thống Kê Tổng Quan",
  orders     : "Quản Lý Đơn Hàng",
  products   : "Quản Lý Sản Phẩm",
  categories : "Quản Lý Danh Mục",
  accounts   : "Tài Khoản & Phân Quyền",
};
