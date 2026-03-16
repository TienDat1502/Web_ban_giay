import { ApiService } from "./APIService.js";
import type { AdminOrder, DashboardStats } from "../models/Admin.js";
export declare class AdminService extends ApiService {
    private static instance;
    static getInstance(): AdminService;
    /** Lấy danh sách tất cả sản phẩm */
    static getAllProducts(): Promise<any[]>;
    /** Tính toán số liệu Dashboard */
    static getStats(): Promise<DashboardStats>;
    static getAllOrders(): Promise<AdminOrder[]>;
    static updateOrderStatus(orderId: string | number, status: string): Promise<void>;
    static deleteProduct(id: string | number): Promise<void>;
    static getProductById(id: string | number): Promise<any>;
    static updateProduct(id: string | number, product: any): Promise<void>;
    static addProduct(product: any): Promise<void>;
}
//# sourceMappingURL=AdminService.d.ts.map