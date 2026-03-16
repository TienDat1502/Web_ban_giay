import { ApiService } from "./APIService.js";
import type { Product, ProductCategory, ProductBrand } from "../models/Product.js";
export declare class ProductService extends ApiService {
    private static instance;
    /**
     * 1. Lấy tất cả sản phẩm
     */
    static getAll(): Promise<Product[]>;
    /**
     * 2. Lấy chi tiết sản phẩm theo ID
     */
    static getById(id: number | string): Promise<Product | undefined>;
    /**
     * 3. Lấy sản phẩm liên quan (Đã hợp nhất và sửa lỗi trùng lặp)
     * Ưu tiên lọc theo Category để khớp với loại sân user đang xem
     */
    static getRelated(currentProduct: Product, limit?: number): Promise<Product[]>;
    /**
     * 4. Lọc theo danh mục (Server xử lý)
     */
    static getByCategory(category: ProductCategory): Promise<Product[]>;
    /**
     * 5. Lọc theo thương hiệu (Server xử lý)
     */
    static getByBrand(brand: ProductBrand): Promise<Product[]>;
    /**
     * 6. Tìm kiếm sản phẩm
     */
    static searchProducts(keyword: string): Promise<Product[]>;
    /** * 7. Các hàm lọc trạng thái (Frontend xử lý)
     */
    static getSaleProducts(): Promise<Product[]>;
    static getNewArrivals(limit?: number): Promise<Product[]>;
    static getHotProducts(limit?: number): Promise<Product[]>;
}
//# sourceMappingURL=ProductService.d.ts.map