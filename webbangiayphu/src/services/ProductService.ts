// src/services/ProductService.ts
import { ApiService } from "./APIService.js";
import type { Product, ProductCategory, ProductBrand } from "../models/Product.js";

export class ProductService extends ApiService {
  private static instance = new ProductService();

  /**
   * 1. Lấy tất cả sản phẩm
   */
  static async getAll(): Promise<Product[]> {
    return await this.instance.get<Product[]>("/products");
  }

  /**
   * 2. Lấy chi tiết sản phẩm theo ID
   */
  static async getById(id: number | string): Promise<Product | undefined> {
    try {
      return await this.instance.get<Product>(`/products/${id}`);
    } catch {
      return undefined;
    }
  }

  /**
   * 3. Lấy sản phẩm liên quan (Đã hợp nhất và sửa lỗi trùng lặp)
   * Ưu tiên lọc theo Category để khớp với loại sân user đang xem
   */
  static async getRelated(currentProduct: Product, limit = 4): Promise<Product[]> {
    if (!currentProduct) return [];
    
    // Lấy loại sân của sản phẩm hiện tại (ví dụ: "fg")
    const catId = currentProduct.category;
    const currentId = currentProduct._id || currentProduct.id;

    if (!catId) {
      // Nếu không có category, thử lọc theo brand
      const brandList = await this.getByBrand(currentProduct.brand as ProductBrand);
      return brandList
        .filter(p => (p._id || p.id) !== currentId)
        .slice(0, limit);
    }

    // Gọi API lọc theo category từ Server
    const list = await this.instance.get<Product[]>(`/products?category=${catId}`);

    // Lọc bỏ chính nó ra khỏi danh sách
    return list
      .filter(p => (p._id || p.id) !== currentId)
      .slice(0, limit);
  }

  /**
   * 4. Lọc theo danh mục (Server xử lý)
   */
  static async getByCategory(category: ProductCategory): Promise<Product[]> {
    return await this.instance.get<Product[]>(`/products?category=${category}`);
  }

  /**
   * 5. Lọc theo thương hiệu (Server xử lý)
   */
  static async getByBrand(brand: ProductBrand): Promise<Product[]> {
    return await this.instance.get<Product[]>(`/products?brand=${brand}`);
  }

  /**
   * 6. Tìm kiếm sản phẩm
   */
  static async searchProducts(keyword: string): Promise<Product[]> {
    return await this.instance.get<Product[]>(`/products?name_like=${keyword}`);
  }

  /** * 7. Các hàm lọc trạng thái (Frontend xử lý)
   */
  static async getSaleProducts(): Promise<Product[]> {
    const all = await this.getAll();
    return all
      .filter((p) => p.status === "sale" || (p.badge?.includes("%") ?? false))
      .reverse(); 
  }

  static async getNewArrivals(limit = 4): Promise<Product[]> {
    const all = await this.getAll();
    return all
      .filter((p) => p.status === "new")
      .reverse() 
      .slice(0, limit);
  }

  static async getHotProducts(limit = 4): Promise<Product[]> {
    const all = await this.getAll();
    return all
      .filter((p) => p.status === "hot")
      .reverse() 
      .slice(0, limit);
  }
}