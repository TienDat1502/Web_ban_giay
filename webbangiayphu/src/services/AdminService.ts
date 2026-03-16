// src/services/AdminService.ts

import { ApiService } from "./APIService.js";
import { ProductService } from "./ProductService.js";
import type { AdminOrder, DashboardStats } from "../models/Admin.js";

export class AdminService extends ApiService {
    private static instance: AdminService;

    public static getInstance(): AdminService {
        if (!AdminService.instance) {
            AdminService.instance = new AdminService();
        }
        return AdminService.instance;
    }

    /** Lấy danh sách tất cả sản phẩm */
    public static async getAllProducts(): Promise<any[]> {
        return await ProductService.getAll();
    }

    /** Tính toán số liệu Dashboard */
    public static async getStats(): Promise<DashboardStats> {
        const _this = this.getInstance();

        try {
            const [products, orders, users] = await Promise.all([
                ProductService.getAll(),
                _this.get<AdminOrder[]>("/orders"),
                _this.get<any[]>("/users") 
            ]);

            // --- SỬA LỖI TẠI ĐÂY ---
            // Chỉ tính tiền khi trạng thái là "completed" (Đã giao/Hoàn thành)
            const revenue = orders
                .filter((o: any) => o.status === "completed" || o.status === "Đã giao") 
                .reduce((sum: number, o: any) => {
                    const val = o.total_amount || o.total || 0;
                    
                    let price = 0;
                    if (typeof val === 'string') {
                        // Xóa hết ký tự không phải số để tính toán
                        price = Number(val.replace(/[^0-9]/g, ""));
                    } else {
                        price = Number(val);
                    }

                    return sum + price;
                }, 0);

            return {
                revenue,
                orders: orders.length,
                products: products.length,
                members: users.length,
            };
        } catch (error) {
            console.error("Lỗi lấy dữ liệu thống kê:", error);
            return { revenue: 0, orders: 0, products: 0, members: 0 };
        }
    }

    public static async getAllOrders(): Promise<AdminOrder[]> {
        return await this.getInstance().get<AdminOrder[]>("/orders");
    }

    public static async updateOrderStatus(orderId: string | number, status: string): Promise<void> {
        const _instance = this.getInstance();
        await _instance.patch(`/orders/${orderId}`, { status });
    }

    public static async deleteProduct(id: string | number): Promise<void> {
        await this.getInstance().delete(`/products/${id}`);
    }

    public static async getProductById(id: string | number): Promise<any> {
        return await this.getInstance().get(`/products/${id}`);
    }
    
    public static async updateProduct(id: string | number, product: any): Promise<void> {
        await this.getInstance().put(`/products/${id}`, product); 
    }
    
    public static async addProduct(product: any): Promise<void> {
        await this.getInstance().post('/products', product);
    }
}