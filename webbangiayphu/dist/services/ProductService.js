// src/services/ProductService.ts
import { ApiService } from "./APIService.js";
export class ProductService extends ApiService {
    /**
     * 1. Lấy tất cả sản phẩm
     */
    static async getAll() {
        return await this.instance.get("/products");
    }
    /**
     * 2. Lấy chi tiết sản phẩm theo ID
     */
    static async getById(id) {
        try {
            return await this.instance.get(`/products/${id}`);
        }
        catch (_a) {
            return undefined;
        }
    }
    /**
     * 3. Lấy sản phẩm liên quan (Đã hợp nhất và sửa lỗi trùng lặp)
     * Ưu tiên lọc theo Category để khớp với loại sân user đang xem
     */
    static async getRelated(currentProduct, limit = 4) {
        if (!currentProduct)
            return [];
        // Lấy loại sân của sản phẩm hiện tại (ví dụ: "fg")
        const catId = currentProduct.category;
        const currentId = currentProduct._id || currentProduct.id;
        if (!catId) {
            // Nếu không có category, thử lọc theo brand
            const brandList = await this.getByBrand(currentProduct.brand);
            return brandList
                .filter(p => (p._id || p.id) !== currentId)
                .slice(0, limit);
        }
        // Gọi API lọc theo category từ Server
        const list = await this.instance.get(`/products?category=${catId}`);
        // Lọc bỏ chính nó ra khỏi danh sách
        return list
            .filter(p => (p._id || p.id) !== currentId)
            .slice(0, limit);
    }
    /**
     * 4. Lọc theo danh mục (Server xử lý)
     */
    static async getByCategory(category) {
        return await this.instance.get(`/products?category=${category}`);
    }
    /**
     * 5. Lọc theo thương hiệu (Server xử lý)
     */
    static async getByBrand(brand) {
        return await this.instance.get(`/products?brand=${brand}`);
    }
    /**
     * 6. Tìm kiếm sản phẩm
     */
    static async searchProducts(keyword) {
        return await this.instance.get(`/products?name_like=${keyword}`);
    }
    /** * 7. Các hàm lọc trạng thái (Frontend xử lý)
     */
    static async getSaleProducts() {
        const all = await this.getAll();
        return all
            .filter((p) => { var _a, _b; return p.status === "sale" || ((_b = (_a = p.badge) === null || _a === void 0 ? void 0 : _a.includes("%")) !== null && _b !== void 0 ? _b : false); })
            .reverse();
    }
    static async getNewArrivals(limit = 4) {
        const all = await this.getAll();
        return all
            .filter((p) => p.status === "new")
            .reverse()
            .slice(0, limit);
    }
    static async getHotProducts(limit = 4) {
        const all = await this.getAll();
        return all
            .filter((p) => p.status === "hot")
            .reverse()
            .slice(0, limit);
    }
}
ProductService.instance = new ProductService();
//# sourceMappingURL=ProductService.js.map