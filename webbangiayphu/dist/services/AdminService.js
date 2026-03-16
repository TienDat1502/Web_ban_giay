// src/services/AdminService.ts
import { ApiService } from "./APIService.js";
import { ProductService } from "./ProductService.js";
export class AdminService extends ApiService {
    static getInstance() {
        if (!AdminService.instance) {
            AdminService.instance = new AdminService();
        }
        return AdminService.instance;
    }
    /** Lấy danh sách tất cả sản phẩm */
    static async getAllProducts() {
        return await ProductService.getAll();
    }
    /** Tính toán số liệu Dashboard */
    static async getStats() {
        const _this = this.getInstance();
        try {
            const [products, orders, users] = await Promise.all([
                ProductService.getAll(),
                _this.get("/orders"),
                _this.get("/users")
            ]);
            // --- SỬA LỖI TẠI ĐÂY ---
            // Chỉ tính tiền khi trạng thái là "completed" (Đã giao/Hoàn thành)
            const revenue = orders
                .filter((o) => o.status === "completed" || o.status === "Đã giao")
                .reduce((sum, o) => {
                const val = o.total_amount || o.total || 0;
                let price = 0;
                if (typeof val === 'string') {
                    // Xóa hết ký tự không phải số để tính toán
                    price = Number(val.replace(/[^0-9]/g, ""));
                }
                else {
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
        }
        catch (error) {
            console.error("Lỗi lấy dữ liệu thống kê:", error);
            return { revenue: 0, orders: 0, products: 0, members: 0 };
        }
    }
    static async getAllOrders() {
        return await this.getInstance().get("/orders");
    }
    static async updateOrderStatus(orderId, status) {
        const _instance = this.getInstance();
        await _instance.patch(`/orders/${orderId}`, { status });
    }
    static async deleteProduct(id) {
        await this.getInstance().delete(`/products/${id}`);
    }
    static async getProductById(id) {
        return await this.getInstance().get(`/products/${id}`);
    }
    static async updateProduct(id, product) {
        await this.getInstance().put(`/products/${id}`, product);
    }
    static async addProduct(product) {
        await this.getInstance().post('/products', product);
    }
}
//# sourceMappingURL=AdminService.js.map