import type { AdminOrder, AdminUser, AdminCategory, DashboardStats } from "../models/Admin.js";
import type { Product } from "../models/Product.js";
export declare function renderStatsCards(stats: DashboardStats): string;
export declare function renderRecentOrderRows(orders: AdminOrder[]): string;
export declare function renderOrderRows(orders: AdminOrder[]): string;
export declare function renderAdminProductRows(products: Product[]): string;
export declare function renderCategoryRows(categories: AdminCategory[]): string;
export declare function renderUserRows(users: AdminUser[]): string;
//# sourceMappingURL=AdminView.d.ts.map