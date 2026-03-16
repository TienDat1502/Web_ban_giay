import { updateCartBadge } from "./SharedController.js";
import { CartService } from "../services/CartService.js";
import { ProductService } from "../services/ProductService.js";
import { renderCartItemList } from "../views/CartItemView.js";
import { renderProductList } from "../views/ProductCardView.js";
import { formatMoney } from "../utils/formatMoney.js";
export class CartController {
    constructor() {
        this.cartService = CartService.getInstance();
        this.discountAmount = 0;
        this.isInitialized = false;
        // SỬA: Dùng string cho ID và thêm biến Action
        this.pendingProductId = null;
        this.pendingAction = 'add';
        this.AVAILABLE_SIZES = ["38", "39", "40", "41", "42", "43"];
    }
    async init() {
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
    renderCartPage() {
        const cart = this.cartService.getCart();
        const emptyEl = document.getElementById("emptyCart");
        const contentEl = document.getElementById("cartContent");
        const listEl = document.getElementById("cartItemsList");
        if (cart.length === 0) {
            if (emptyEl)
                emptyEl.style.display = "block";
            if (contentEl)
                contentEl.style.display = "none";
            return;
        }
        if (emptyEl)
            emptyEl.style.display = "none";
        if (contentEl)
            contentEl.style.display = "block";
        if (listEl)
            listEl.innerHTML = renderCartItemList(cart);
        this.updateSummary();
    }
    updateSummary() {
        const subtotal = this.cartService.getSubtotal();
        const totalQty = this.cartService.getTotalQuantity();
        const total = subtotal - this.discountAmount;
        this.setText("totalItems", String(totalQty));
        this.setText("itemCount", String(totalQty));
        this.setText("subtotalAmount", formatMoney(subtotal));
        this.setText("discountAmount", formatMoney(this.discountAmount));
        this.setText("totalAmount", formatMoney(total));
        this.updateShippingNotice(subtotal);
    }
    updateShippingNotice(subtotal) {
        const notice = document.getElementById("shippingNotice");
        if (!notice)
            return;
        const remaining = 500000 - subtotal;
        notice.innerHTML = remaining <= 0
            ? `<strong style="color:#27ae60;">Bạn được miễn phí vận chuyển! 🎉</strong>`
            : `Mua thêm <strong>${formatMoney(remaining)}</strong> để được miễn phí ship`;
    }
    async renderSuggestedProducts() {
        const container = document.getElementById("suggestedProducts");
        if (!container)
            return;
        const allProducts = await ProductService.getAll();
        container.innerHTML = renderProductList(allProducts.slice(0, 4));
    }
    initCartListEvents() {
        const listEl = document.getElementById("cartItemsList");
        if (!listEl)
            return;
        listEl.addEventListener("click", async (e) => {
            var _a;
            const btn = e.target.closest("[data-cart-action]");
            if (!btn)
                return;
            e.preventDefault();
            e.stopImmediatePropagation();
            const action = btn.dataset.cartAction;
            const id = (_a = btn.dataset.cartId) !== null && _a !== void 0 ? _a : "0";
            const size = btn.dataset.cartSize || "40";
            switch (action) {
                case "minus":
                    await this.cartService.changeQuantity(id, size, -1);
                    break;
                case "plus":
                    await this.cartService.changeQuantity(id, size, 1);
                    break;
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
    initSuggestedEvents() {
        const container = document.getElementById("suggestedProducts");
        if (!container)
            return;
        container.addEventListener("click", async (e) => {
            const target = e.target;
            const addBtn = target.closest(".btn-add-cart");
            const buyBtn = target.closest(".btn-buy-now");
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
    openSizeModal() {
        const modal = document.getElementById("sizeModal");
        const options = document.getElementById("sizeOptions");
        if (!modal || !options)
            return;
        options.innerHTML = this.AVAILABLE_SIZES.map(size => `<button class="size-select-btn" data-size="${size}">${size}</button>`).join("");
        modal.style.display = "flex";
    }
    initSizeModalEvents() {
        const modal = document.getElementById("sizeModal");
        const options = document.getElementById("sizeOptions");
        const closeBtn = document.getElementById("closeSizeModal");
        if (!modal || !options)
            return;
        options.addEventListener("click", async (e) => {
            const btn = e.target.closest(".size-select-btn");
            if (btn && this.pendingProductId) {
                const size = btn.dataset.size;
                const title = await this.cartService.addItem(this.pendingProductId, 1, size);
                if (title) {
                    modal.style.display = "none";
                    this.renderCartPage();
                    updateCartBadge();
                    // SỬA: Chuyển hướng đúng ý bạn
                    if (this.pendingAction === 'buy') {
                        window.location.href = "thanhtoan.html";
                    }
                    else {
                        alert(`Đã thêm "${title}" (Size: ${size}) vào giỏ hàng!`);
                    }
                }
            }
        });
        closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => modal.style.display = "none");
        window.addEventListener("click", (e) => {
            if (e.target === modal)
                modal.style.display = "none";
        });
    }
    initVoucherEvent() {
        const btn = document.getElementById("btnApplyVoucher");
        const input = document.getElementById("voucherInput");
        if (!btn || !input)
            return;
        btn.onclick = () => {
            const code = input.value.trim();
            const result = this.cartService.applyVoucher(code);
            if (result && "error" in result) {
                alert(result.error);
                return;
            }
            this.discountAmount = result.discount;
            alert(`Áp dụng thành công: ${result.desc}`);
            this.updateSummary();
        };
    }
    initClearCartEvent() {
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
    initCheckoutEvent() {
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
    setText(id, value) {
        const el = document.getElementById(id);
        if (el)
            el.textContent = value;
    }
}
//# sourceMappingURL=CartController.js.map