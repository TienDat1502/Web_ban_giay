import type { Customer } from "./Order";
export type OrderStatus = "pending" | "delivery" | "completed" | "cancel";
/** 1 đơn hàng hiển thị trong admin */
export interface AdminOrder {
    items: any;
    _id?: string;
    orderNumber: string;
    id: string;
    customer: Customer;
    phone: string;
    total: any;
    payment: string;
    status: OrderStatus;
    date: string;
}
export type UserRole = "admin" | "user";
export interface AdminUser {
    username: string;
    email: string;
    role: UserRole;
    joinDate: string;
}
export interface AdminCategory {
    id: string;
    name: string;
    description: string;
}
export interface DashboardStats {
    revenue: number;
    orders: number;
    products: number;
    members: number;
}
export type AdminTab = "dashboard" | "orders" | "products" | "categories" | "accounts";
export declare const TAB_TITLES: Record<AdminTab, string>;
//# sourceMappingURL=Admin.d.ts.map