// src/controllers/CartController.ts
import type { IController }          from "./IController.js";
import { updateCartBadge }            from "./SharedController.js";
import { CartService }                from "../services/CartService.js";
import { ProductService }             from "../services/ProductService.js";
import { renderCartItemList }         from "../views/CartItemView.js";
import { renderProductList }          from "../views/ProductCardView.js";
import { formatMoney }                from "../utils/formatMoney.js";

export class CartController implements IController {
  private cartService = CartService.getInstance(); 
  private discountAmount = 0;
  private isInitialized = false;

  // SỬA: Dùng string cho ID và thêm biến Action
  private pendingProductId: string | null = null; 
  private pendingAction: 'add' | 'buy' = 'add';   
  
  private readonly AVAILABLE_SIZES = ["38", "39", "40", "41", "42", "43"];

  async init(): Promise<void> {
    this.renderCartPage();
    await this.renderSuggestedProducts();
    
    if (!this.isInitialized) {
      this.initCartListEvents();
      this.initSuggestedEvents(); // Sự kiện cho nút ở phần Gợi ý
      this.initSizeModalEvents(); 
      this.initVoucherEvent();
      this.initClearCartEvent();
      this.initCheckoutEvent();
      this.isInitialized = true;
    }
    
    updateCartBadge();
  }

  // ... (Phần render giữ nguyên) ...
  private renderCartPage(): void {
    const cart      = this.cartService.getCart();
    const emptyEl   = document.getElementById("emptyCart");
    const contentEl = document.getElementById("cartContent");
    const listEl    = document.getElementById("cartItemsList");
    
    if (cart.length === 0) {
      if (emptyEl)   emptyEl.style.display   = "block";
      if (contentEl) contentEl.style.display = "none";
      return;
    }
    if (emptyEl)   emptyEl.style.display   = "none";
    if (contentEl) contentEl.style.display = "block";
    if (listEl)    listEl.innerHTML        = renderCartItemList(cart);
    this.updateSummary();
  }

  private updateSummary(): void {
    const subtotal = this.cartService.getSubtotal();
    const totalQty = this.cartService.getTotalQuantity();
    const total    = subtotal - this.discountAmount;

    this.setText("totalItems",     String(totalQty));
    this.setText("itemCount",      String(totalQty));
    this.setText("subtotalAmount", formatMoney(subtotal));
    this.setText("discountAmount", formatMoney(this.discountAmount));
    this.setText("totalAmount",    formatMoney(total));
    this.updateShippingNotice(subtotal);
  }

  private updateShippingNotice(subtotal: number): void {
    const notice = document.getElementById("shippingNotice");
    if (!notice) return;
    const remaining = 500000 - subtotal;
    notice.innerHTML = remaining <= 0
      ? `<strong style="color:#27ae60;">Bạn được miễn phí vận chuyển! 🎉</strong>`
      : `Mua thêm <strong>${formatMoney(remaining)}</strong> để được miễn phí ship`;
  }

  private async renderSuggestedProducts(): Promise<void> {
    const container = document.getElementById("suggestedProducts");
    if (!container) return;
    const allProducts = await ProductService.getAll();
    container.innerHTML = renderProductList(allProducts.slice(0, 4));
  }

  private initCartListEvents(): void {
    const listEl = document.getElementById("cartItemsList");
    if (!listEl) return;
  
    listEl.addEventListener("click", async (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-cart-action]");
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation(); 

      const action = btn.dataset.cartAction!;
      const id     = btn.dataset.cartId ?? "0";
      const size   = btn.dataset.cartSize || "40";

      switch (action) {
        case "minus":  await this.cartService.changeQuantity(id, size, -1); break;
        case "plus":   await this.cartService.changeQuantity(id, size, 1);  break;
        case "remove": 
          if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
            await this.cartService.removeItem(id, size);
          }
          break;
      }
      this.renderCartPage(); 
      updateCartBadge();
    });
  }

  // SỬA: Logic nút bấm ở phần Gợi ý (Giống HomeController)
  private initSuggestedEvents(): void {
    const container = document.getElementById("suggestedProducts");
    if (!container) return;

    container.addEventListener("click", async (e: Event) => {
      const target = e.target as HTMLElement;
      
      const addBtn = target.closest<HTMLElement>(".btn-add-cart");
      const buyBtn = target.closest<HTMLElement>(".btn-buy-now");
  
      if (addBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.pendingProductId = addBtn.dataset.productId || ""; // Lấy String
        this.pendingAction = 'add';
        this.openSizeModal();
        return;
      }

      if (buyBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.pendingProductId = buyBtn.dataset.productId || ""; // Lấy String
        this.pendingAction = 'buy'; 
        this.openSizeModal();       
      }
    });
  }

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
    const closeBtn = document.getElementById("closeSizeModal");

    if (!modal || !options) return;

    options.addEventListener("click", async (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".size-select-btn");
      if (btn && this.pendingProductId) {
        const size = btn.dataset.size!;
        
        const title = await this.cartService.addItem(this.pendingProductId, 1, size);
        
        if (title) {
          modal.style.display = "none";
          this.renderCartPage();
          updateCartBadge();

          // SỬA: Chuyển hướng đúng ý bạn
          if (this.pendingAction === 'buy') {
             window.location.href = "thanhtoan.html";
          } else {
             alert(`Đã thêm "${title}" (Size: ${size}) vào giỏ hàng!`);
          }
        }
      }
    });

    closeBtn?.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });
  }

  private initVoucherEvent(): void {
    const btn   = document.getElementById("btnApplyVoucher") as HTMLButtonElement | null;
    const input = document.getElementById("voucherInput")    as HTMLInputElement  | null;
    if (!btn || !input) return;
    btn.onclick = () => {
      const code = input.value.trim();
      const result = this.cartService.applyVoucher(code);
      if (result && "error" in result) { alert(result.error); return; }
      
      this.discountAmount = (result as { discount: number }).discount;
      alert(`Áp dụng thành công: ${(result as { desc: string }).desc}`);
      this.updateSummary();
    };
  }

  private initClearCartEvent(): void {
    const btn = document.getElementById("btnClearCart");
    if (btn) {
      btn.onclick = () => {
        if (confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
          this.cartService.clearCart();
          this.renderCartPage();
          updateCartBadge();
        }
      };
    }
  }

  private initCheckoutEvent(): void {
    const btn = document.getElementById("btnCheckout");
    
    if (btn) {
      btn.onclick = (e) => {
        e.preventDefault();
        
        // Kiểm tra giỏ hàng có trống không
        const cart = this.cartService.getCart();
        if (cart.length === 0) {
            alert("Giỏ hàng của bạn đang trống!");
            return;
        }

        // Nếu có hàng, chuyển sang trang thanh toán
        // (Dữ liệu vẫn nằm yên trong localStorage, không cần "lưu" lại)
        window.location.href = "thanhtoan.html"; 
      };
    }
  }

  private setText(id: string, value: string): void {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
}