// src/controllers/HomeController.ts

import type { IController }            from "./IController.js";
import { updateCartBadge }            from "./SharedController.js";
import { ProductService }             from "../services/ProductService.js";
import { CategoryService }            from "../services/CategoryService.js";
import { renderProductList }          from "../views/ProductCardView.js";
import { CartService }                from "../services/CartService.js";

export class HomeController implements IController {
  private currentSlide   = 0;
  private autoplayTimer: ReturnType<typeof setInterval> | null = null;
  private isInitialized  = false; 
  
  // SỬA: Dùng string cho ID (MongoDB) và thêm biến Action
  private pendingProductId: string | null = null;
  private pendingAction: 'add' | 'buy' = 'add'; 

  private readonly AVAILABLE_SIZES = ["38", "39", "40", "41", "42", "43"];

  async init(): Promise<void> {
    this.initSlideshow(); 
    await this.renderHomeSections();
    
    if (!this.isInitialized) {
      this.initEvents();
      this.initSizeModalEvents(); 
      this.isInitialized = true;
    }
    
    updateCartBadge();
  }

  // ── Xử lý sự kiện Click (Đã sửa logic Mua Ngay) ──────────────────────────
  private initEvents(): void {
    document.addEventListener("click", async (e: Event) => {
      const target = e.target as HTMLElement;
      
      const addBtn = target.closest<HTMLElement>(".btn-add-cart");
      const buyBtn = target.closest<HTMLElement>(".btn-buy-now");

      // Trường hợp 1: Nhấn THÊM GIỎ -> Hiện bảng chọn size
      if (addBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        
        this.pendingProductId = addBtn.dataset.productId || ""; 
        this.pendingAction = 'add'; // Đánh dấu hành động
        this.openSizeModal(); 
        return;
      }

      // Trường hợp 2: Nhấn MUA NGAY -> CŨNG HIỆN BẢNG CHỌN SIZE
      if (buyBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        
        this.pendingProductId = buyBtn.dataset.productId || "";
        this.pendingAction = 'buy'; // Đánh dấu hành động là MUA
        this.openSizeModal();       
      }
    });
  }

  // ── Logic Modal Chọn Size ──────────────────────────────────────────────────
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

    // Khi khách chọn 1 size cụ thể
    options.addEventListener("click", async (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".size-select-btn");
      
      if (btn && this.pendingProductId) {
        const size = btn.dataset.size!;
        
        // Gọi Service thêm vào giỏ
        const title = await CartService.getInstance().addItem(this.pendingProductId, 1, size);
        
        if (title) {
          modal.style.display = "none";
          updateCartBadge();

          // KIỂM TRA HÀNH ĐỘNG ĐỂ ĐIỀU HƯỚNG
          if (this.pendingAction === 'buy') {
             // Nếu là Mua ngay -> Chuyển sang thanh toán
             window.location.href = "thanhtoan.html";
          } else {
             // Nếu là Thêm giỏ -> Chỉ báo thành công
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

  // ── Slideshow Logic (ĐÃ FIX LỖI ĐỎ TERMINAL) ────────────────────────────
  private getSlides(): HTMLElement[] { return Array.from(document.querySelectorAll<HTMLElement>(".slide")); }
  private getDots(): HTMLElement[] { return Array.from(document.querySelectorAll<HTMLElement>(".nav-dot")); }

  private showSlide(index: number): void {
    const slides = this.getSlides();
    const dots   = this.getDots();
    
    if (!slides.length) return;
  
    // Reset active
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d)  => d.classList.remove("active"));
  
    // Tính toán index
    this.currentSlide = (index + slides.length) % slides.length;
  
    // Active slide (Thêm kiểm tra tồn tại để tránh lỗi undefined)
    slides[this.currentSlide]?.classList.add("active");
    dots[this.currentSlide]?.classList.add("active");

  }

  private startAutoplay(): void {
    if (this.autoplayTimer) clearInterval(this.autoplayTimer);
    this.autoplayTimer = setInterval(() => this.showSlide(this.currentSlide + 1), 5000);
  }

  private initSlideshow(): void {
    const nextBtn = document.querySelector<HTMLElement>(".nav-arrow.next");
    const prevBtn = document.querySelector<HTMLElement>(".nav-arrow.prev");

    if (nextBtn) nextBtn.addEventListener("click", () => { this.showSlide(this.currentSlide + 1); this.startAutoplay(); });
    if (prevBtn) prevBtn.addEventListener("click", () => { this.showSlide(this.currentSlide - 1); this.startAutoplay(); });

    this.getDots().forEach((dot) => {
      dot.addEventListener("click", () => {
        const slideIndex = parseInt(dot.getAttribute("data-slide") ?? "0", 10);
        this.showSlide(slideIndex);
        this.startAutoplay();
      });
    });

    this.startAutoplay();
  }

  // ── Render Sections ───────────────────────────────────────────────────────
  private async renderHomeSections(): Promise<void> {
    const [newArrivals, hotProducts, allProducts] = await Promise.all([
      ProductService.getNewArrivals(),
      ProductService.getHotProducts(),
      ProductService.getAll()
    ]);

    this.renderSection("newArrivalList", renderProductList(newArrivals));
    this.renderSection("lookingList",    renderProductList(hotProducts));
    this.renderSection("productList",    renderProductList(allProducts.slice(0, 8)));
    
    this.renderBrandLogos();
    this.renderCategories();
  }

  private renderSection(id: string, html: string): void {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  private renderBrandLogos(): void {
    const el = document.getElementById("brandList");
    if (!el) return;
    el.innerHTML = CategoryService.getBrandLogos()
      .map((logo) => `<div class="brand-card"><img src="${logo}"></div>`)
      .join("");
  }

  private async renderCategories(): Promise<void> {
    const el = document.getElementById("categoryList");
    if (!el) return;
    const categories = await CategoryService.getAll(); 
    el.innerHTML = categories
      .map((cat) => `
          <div class="category-card" onclick="window.location.href='category.html?cat=${cat.id}'">
            <i class="fas ${cat.icon} fa-3x" style="color: ${cat.color};"></i>
            <span>${cat.name}</span>
          </div>`
      ).join("");
  }
}