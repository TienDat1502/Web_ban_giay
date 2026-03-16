export type OrderStatus = "pending" | "delivery" | "completed" | "cancel";
/** 1 đơn hàng hiển thị trong admin */
export interface AdminOrder {
    id: string;
    customer: string;
    phone: string;
    total: number;
    payment: string;
    status: OrderStatus;
    date: string;
}
export type UserRole = "admin" | "customer";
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
//# sourceMappingURL=AdminOrder.d.ts.map