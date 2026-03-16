import { ApiService } from "./APIService.js";
import type { Category, CategoryPageConfig } from "../models/Category.js";
export declare class CategoryService extends ApiService {
    private static instance;
    /** * SỬA QUAN TRỌNG: Đổi 'patch' thành 'get'
     * Để khớp với router.get('/categories') trên Server Node.js
     */
    static getAll(): Promise<Category[]>;
    /** Lấy cấu hình tiêu đề và breadcrumb theo mã danh mục */
    static getPageConfig(catId: string): CategoryPageConfig;
    /** Lấy danh sách logo thương hiệu */
    static getBrandLogos(): string[];
    /** Lấy danh sách quận huyện theo tỉnh thành */
    static getDistricts(provinceKey: string): string[];
}
//# sourceMappingURL=CategoryService.d.ts.map