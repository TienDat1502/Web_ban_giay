// src/controllers/ProductDetailController.ts

import type { IController }       from "./IController.js";
import { updateCartBadge }        from "./SharedController.js";
import type { Product }           from "../models/Product.js";
import { ProductService }         from "../services/ProductService.js";
import { CartService }            from "../services/CartService.js";
import { renderProductList }      from "../views/ProductCardView.js";
import { formatMoney }            from "../utils/formatMoney.js";

export class ProductDetailController implements IController {
  private cartService = CartService.getInstance(); 
  private product!: Product;

  // 1. Thêm các biến trạng thái cho Modal (để xử lý sản phẩm liên quan)
  private pendingProductId: string | null = null;
  private pendingAction: 'add' | 'buy' = 'add';
  private readonly AVAILABLE_SIZES = ["38", "39", "40", "41", "42", "43"];

  async init(): Promise<void> {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id");
    
    if (!productId) {
      window.location.href = "index.html";
      return;
    }

    // Lấy thông tin sản phẩm chính
    const product = await ProductService.getById(productId);
    if (!product) {
      alert("Sản phẩm không tồn tại!");
      window.location.href = "index.html";
      return;
    }

    this.product = product;
    
    // Render giao diện
    this.populatePage();
    this.initThumbnailSwitch();
    this.initSizeSelector();
    this.initQuantityButtons();
    
    // Sự kiện cho sản phẩm CHÍNH (Main Product)
    this.initMainProductActions();

    // Render & Sự kiện cho sản phẩm LIÊN QUAN (Related Products)
    await this.initRelatedProducts();
    this.initRelatedProductsEvents(); // <--- MỚI THÊM
    this.initSizeModalEvents();       // <--- MỚI THÊM

    updateCartBadge();
  }

  // ── Xử lý Sản Phẩm Chính (Main Product) ──────────────────────────────────
  private initMainProductActions(): void {
    const btnCart = document.querySelector(".btn-cart");
    const btnBuy  = document.querySelector(".btn-buy");

    // Nút Thêm vào giỏ (Sản phẩm chính)
    if (btnCart) {
        btnCart.addEventListener("click", async () => {
            const size = this.getSelectedSize();
            const qty  = this.getQuantity();
            const pid  = String(this.product._id || this.product.id);
            
            const title = await this.cartService.addItem(pid, qty, size);
            if (title) {
                updateCartBadge();
                alert(`Đã thêm ${qty} đôi ${title} (Size ${size}) vào giỏ hàng!`);
            }
        });
    }

    // Nút Mua ngay (Sản phẩm chính)
    if (btnBuy) {
        btnBuy.addEventListener("click", async () => {
            const size = this.getSelectedSize();
            const qty  = this.getQuantity();
            const pid  = String(this.product._id || this.product.id);

            await this.cartService.addItem(pid, qty, size);
            updateCartBadge();
            window.location.href = "thanhtoan.html";
        });
    }
  }

  // ── Xử lý Sản Phẩm Liên Quan (Related Products) ──────────────────────────
  private async initRelatedProducts(): Promise<void> {
    const container = document.getElementById("relatedProductList");
    if (!container) return;
    
    const related = await ProductService.getRelated(this.product);
    container.innerHTML = renderProductList(related);
  }

  // Lắng nghe sự kiện click trong danh sách sản phẩm liên quan
  private initRelatedProductsEvents(): void {
    const container = document.getElementById("relatedProductList");
    if (!container) return;

    container.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLElement;
      
      const addBtn = target.closest<HTMLElement>(".btn-add-cart");
      const buyBtn = target.closest<HTMLElement>(".btn-buy-now");

      // 1. Nhấn THÊM GIỎ (Sản phẩm liên quan)
      if (addBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        
        this.pendingProductId = addBtn.dataset.productId || "";
        this.pendingAction = 'add';
        this.openSizeModal();
        return;
      }

      // 2. Nhấn MUA NGAY (Sản phẩm liên quan)
      if (buyBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        
        this.pendingProductId = buyBtn.dataset.productId || "";
        this.pendingAction = 'buy';
        this.openSizeModal();
      }
    });
  }

  // ── Logic Modal Chọn Size (Dùng chung cho SP liên quan) ──────────────────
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
        
        // Luôn thêm 1 sản phẩm khi chọn từ list liên quan
        const title = await this.cartService.addItem(this.pendingProductId, 1, size);
        
        if (title) {
          modal.style.display = "none";
          updateCartBadge();

          if (this.pendingAction === 'buy') {
             window.location.href = "thanhtoan.html";
          } else {
             alert(`Đã thêm "${title}" (Size: ${size}) vào giỏ hàng!`);
          }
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

  // ── Các hàm phụ trợ (Render trang chi tiết) ──────────────────────────────
  private populatePage(): void {
    const p = this.product;
    this.setText(".product-info h1", p.name);
    this.setText(".current-price", formatMoney(p.price));
    if (p.oldPrice) this.setText(".old-price", formatMoney(p.oldPrice));

    const mainImg = document.getElementById("mainImg") as HTMLImageElement | null;
    let rawPath = p.image || (p as any).img || "";
    if (rawPath === "no image") rawPath = "";

    let finalSrc = "image/logo1.png"; 
    if (rawPath) {
        if (rawPath.startsWith("http")) {
            finalSrc = rawPath; 
        } else {
            const cleanPath = rawPath.replace(/^public\//, "");
            finalSrc = `http://localhost:3000/${cleanPath}`;
        }
    }

    if (mainImg) {
        mainImg.src = finalSrc;
        mainImg.onerror = () => { mainImg.src = "image/logo1.png"; };
    }

    document.querySelectorAll<HTMLImageElement>(".thumbnail img").forEach((img) => {
        img.src = finalSrc;
        img.onerror = () => { img.src = "image/logo1.png"; };
    });
  }

  private initThumbnailSwitch(): void {
    const thumbs  = Array.from(document.querySelectorAll<HTMLElement>(".thumbnail"));
    const mainImg = document.getElementById("mainImg") as HTMLImageElement | null;
    if (!mainImg) return;

    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        thumbs.forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
        const src = thumb.querySelector<HTMLImageElement>("img")?.src ?? "";
        mainImg.src = src;
      });
    });
  }

  private initSizeSelector(): void {
    const options = Array.from(document.querySelectorAll<HTMLElement>(".size-option"));
    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        options.forEach((o) => o.classList.remove("active"));
        opt.classList.add("active");
      });
    });
  }

  private initQuantityButtons(): void {
    const input    = document.getElementById("product-qty") as HTMLInputElement | null;
    const minusBtn = document.querySelector<HTMLButtonElement>(".qty-btn.minus");
    const plusBtn  = document.querySelector<HTMLButtonElement>(".qty-btn.plus");
    if (!input || !minusBtn || !plusBtn) return;

    minusBtn.addEventListener("click", () => {
      const val = parseInt(input.value, 10);
      if (val > 1) input.value = String(val - 1);
    });
    plusBtn.addEventListener("click", () => {
      input.value = String(parseInt(input.value, 10) + 1);
    });
  }

  private getSelectedSize(): string {
    return document.querySelector<HTMLElement>(".size-option.active")?.innerText ?? "40";
  }

  private getQuantity(): number {
    const input = document.getElementById("product-qty") as HTMLInputElement | null;
    return input ? parseInt(input.value, 10) || 1 : 1;
  }

  private setText(selector: string, value: string): void {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) el.textContent = value;
  }
}