// src/controllers/CategoryController.ts

import type { IController }            from "./IController.js";
import { updateCartBadge }            from "./SharedController.js";
import { ProductService }             from "../services/ProductService.js";
import { CategoryService }            from "../services/CategoryService.js";
import { renderProductList }          from "../views/ProductCardView.js";
import { getParam }                   from "../utils/url.js";
import type { Product }               from "../models/Product.js";
import { CartService }                from "../services/CartService.js";

export class CategoryController implements IController {
  // Lấy instance của CartService
  private cartService = CartService.getInstance(); 
  private isInitialized = false;

  // SỬA 1: Đổi sang String để nhận ID MongoDB & Thêm biến Action
  private pendingProductId: string | null = null;
  private pendingAction: 'add' | 'buy' = 'add';

  private readonly AVAILABLE_SIZES = ["38", "39", "40", "41", "42", "43"];
  private originalProducts: Product[] = []; 

  async init(): Promise<void> {
    const catKey = getParam("cat") ?? "fg";

    this.renderBanner(catKey);
    
    // Đợi lấy dữ liệu từ Server trước khi render
    const data = await this.filterProductsByCategory(catKey);
    this.originalProducts = data || []; 
    
    this.renderProductDisplay(this.originalProducts);
    
    if (!this.isInitialized) {
        this.initEvents(); 
        this.initSizeModalEvents();
        this.initFilterEvents(); 
        this.initResetFilterEvent();
        this.isInitialized = true;
    }

    updateCartBadge();
  }

  // ── Hiển thị sản phẩm ─────────────────────────────────────────────────────
  private renderProductDisplay(products: Product[]): void {
    const container = document.getElementById("categoryProductList");
    const countEl   = document.getElementById("productCount");

    if (countEl) countEl.textContent = String(products.length);

    if (container) {
        container.innerHTML = products.length > 0
            ? renderProductList(products) 
            : `<p class="empty-msg">Không tìm thấy sản phẩm nào phù hợp với bộ lọc.</p>`;
    }
  }

  // ── Xử lý Bộ lọc (Filter) ─────────────────────────────────────────────────
  private initFilterEvents(): void {
    const filterInputs = document.querySelectorAll(".filter-brand, .filter-price");
    filterInputs.forEach(input => {
      input.addEventListener("change", () => this.applyFilters());
    });
  }

  private applyFilters(): void {
    if (!this.originalProducts || this.originalProducts.length === 0) return;

    const selectedBrands = Array.from(document.querySelectorAll<HTMLInputElement>(".filter-brand:checked"))
                                .map(el => el.value.toLowerCase());

    const selectedPriceRanges = Array.from(document.querySelectorAll<HTMLInputElement>(".filter-price:checked"))
                                     .map(el => el.value);

    const filtered = this.originalProducts.filter(p => {
        const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand.toLowerCase());
        
        let matchPrice = selectedPriceRanges.length === 0 || selectedPriceRanges.includes("all");
        
        if (!matchPrice) {
            matchPrice = selectedPriceRanges.some(range => {
                const [minStr, maxStr] = range.split("-");
                const min = Number(minStr);
                const max = maxStr ? Number(maxStr) : Infinity;
                return Number(p.price) >= min && Number(p.price) <= max;
            });
        }
        
        return matchBrand && matchPrice;
    });

    this.renderProductDisplay(filtered);
  }

  private initResetFilterEvent(): void {
    const btn = document.getElementById("btnResetFilter");
    if (!btn) return;

    btn.addEventListener("click", () => {
        document.querySelectorAll<HTMLInputElement>(".filter-brand, .filter-price")
                .forEach(input => input.checked = false);
        this.renderProductDisplay(this.originalProducts);
    });
  }

  // ── SỬA QUAN TRỌNG: Logic Nút Bấm (Giống HomeController) ──────────────────
  private initEvents(): void {
    const container = document.getElementById("categoryProductList");
    if (!container) return;

    container.addEventListener("click", async (e: Event) => {
      const target = e.target as HTMLElement;
      
      const addBtn = target.closest<HTMLElement>(".btn-add-cart");
      const buyBtn = target.closest<HTMLElement>(".btn-buy-now");

      // 1. Nút THÊM VÀO GIỎ
      if (addBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        
        // Lấy ID dạng String
        this.pendingProductId = addBtn.dataset.productId || ""; 
        this.pendingAction = 'add';
        this.openSizeModal(); 
        return;
      }

      // 2. Nút MUA NGAY -> Mở bảng chọn size
      if (buyBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        
        // Lấy ID dạng String
        this.pendingProductId = buyBtn.dataset.productId || "";
        this.pendingAction = 'buy';
        this.openSizeModal();
      }
    });
  }

  // ── SỬA QUAN TRỌNG: Logic Modal Chọn Size ─────────────────────────────────
  private openSizeModal(): void {
    const modal = document.getElementById("sizeModal");
    const options = document.getElementById("sizeOptions");
    if (!modal || !options) return;

    options.innerHTML = this.AVAILABLE_SIZES.map(size => 
      `<button class="size-select-btn" data-size="${size}">${size}</button>`
    ).join("");

    modal.style.display = "flex";
  }

  private initSizeModalEvents(): void {
    const modal = document.getElementById("sizeModal");
    const options = document.getElementById("sizeOptions");
    
    if (!modal || !options) return;

    options.addEventListener("click", async (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".size-select-btn");
      
      if (btn && this.pendingProductId) {
        const size = btn.dataset.size!;
        
        // Gọi Service thêm vào giỏ
        const title = await this.cartService.addItem(this.pendingProductId, 1, size);
        
        if (title) {
          modal.style.display = "none";
          updateCartBadge();

          // Kiểm tra hành động để điều hướng
          if (this.pendingAction === 'buy') {
             window.location.href = "thanhtoan.html";
          } else {
             alert(`Đã thêm "${title}" (Size: ${size}) vào giỏ hàng!`);
          }
        } else {
            alert("Lỗi: Không tìm thấy sản phẩm!");
        }
      }
    });

    document.getElementById("closeSizeModal")?.addEventListener("click", () => {
      modal.style.display = "none";
    });
    
    window.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
  }

  private renderBanner(catKey: string): void {
    const config = CategoryService.getPageConfig(catKey);
    const titleEl = document.getElementById("categoryTitle");
    const breadcrumbEl = document.getElementById("breadcrumbCat");
    if (titleEl) titleEl.textContent = config.title;
    if (breadcrumbEl) breadcrumbEl.textContent = config.breadcrumb;
  }

  private async filterProductsByCategory(catKey: string): Promise<Product[]> {
    switch (catKey) {
      case "sale": return await ProductService.getSaleProducts();
      case "mizuno": return await ProductService.getByBrand("mizuno");
      case "accessories": return await ProductService.getByCategory("accessories");
      default: return await ProductService.getByCategory(catKey as any);
    }
  }
}