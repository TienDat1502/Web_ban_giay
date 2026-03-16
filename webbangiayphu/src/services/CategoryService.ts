// src/services/CategoryService.ts
import { ApiService } from "./APIService.js";
import type { Category, CategoryPageConfig } from "../models/Category.js";

// ─── SERVICE ────────────────────────────────────────────────────────────────
export class CategoryService extends ApiService {
  private static instance = new CategoryService();

  /** * SỬA QUAN TRỌNG: Đổi 'patch' thành 'get'
   * Để khớp với router.get('/categories') trên Server Node.js
   */
  static async getAll(): Promise<Category[]> {
    return await this.instance.get<Category[]>("/categories");
  }

  /** Lấy cấu hình tiêu đề và breadcrumb theo mã danh mục */
  static getPageConfig(catId: string): CategoryPageConfig {
    // Lưu ý: catId ở đây phải là "fg", "tf", "ic" (khớp với field 'id' trong JSON bạn import)
    // Nếu catId bị undefined hoặc không tìm thấy, nó sẽ fallback về "fg"
    return (PAGE_CONFIG[catId] ?? PAGE_CONFIG["fg"]) as CategoryPageConfig;
  }

  /** Lấy danh sách logo thương hiệu */
  static getBrandLogos(): string[] {
    return BRAND_LOGOS;
  }

  /** Lấy danh sách quận huyện theo tỉnh thành */
  static getDistricts(provinceKey: string): string[] {
    return DISTRICTS[provinceKey] ?? [];
  }
}

// ─── CẤU HÌNH TRANG (Giữ nguyên) ─────────────────
const PAGE_CONFIG: Record<string, CategoryPageConfig> = {
  fg          : { title: "SÂN CỎ TỰ NHIÊN (FG)",          breadcrumb: "Sân Cỏ Tự Nhiên"  },
  tf          : { title: "SÂN CỎ NHÂN TẠO (TF)",          breadcrumb: "Sân Cỏ Nhân Tạo"  },
  ic          : { title: "FUTSAL - SÂN TRONG NHÀ (IC)",   breadcrumb: "Futsal (IC)"        },
  mizuno      : { title: "THƯƠNG HIỆU MIZUNO",             breadcrumb: "Mizuno"             },
  accessories : { title: "PHỤ KIỆN ĐÁ BÓNG",              breadcrumb: "Phụ Kiện"           },
  sale        : { title: "SALE OFF - GIẢM GIÁ SỐC",       breadcrumb: "Sale Off"           },
  // Bạn có thể thêm các brand vào đây nếu muốn trang brand cũng có title đẹp
  nike        : { title: "GIÀY BÓNG ĐÁ NIKE",             breadcrumb: "Nike"               },
  adidas      : { title: "GIÀY BÓNG ĐÁ ADIDAS",           breadcrumb: "Adidas"             },
  puma        : { title: "GIÀY BÓNG ĐÁ PUMA",             breadcrumb: "Puma"               },
};

const BRAND_LOGOS: string[] = [
  "image/logonike.png",
  "image/logoadidas.jpg",
  "image/Mizuno_logo.jpg",
  "image/logo1.png",
];

const DISTRICTS: Record<string, string[]> = {
  hcm      : ["Quận 1", "Quận 3", "Quận 7", "Quận 10", "Tân Bình", "Phú Nhuận", "Bình Thạnh"],
  hanoi    : ["Ba Đình", "Hoàn Kiếm", "Đống Đa", "Hai Bà Trưng", "Cầu Giấy", "Long Biên"],
  danang   : ["Hải Châu", "Thanh Khê", "Sơn Trà", "Ngũ Hành Sơn", "Liên Chiểu"],
  cantho   : ["Ninh Kiều", "Bình Thủy", "Cái Răng", "Ô Môn", "Thốt Nốt"],
  haiphong : ["Hồng Bàng", "Ngô Quyền", "Lê Chân", "Hải An", "Kiến An"],
};