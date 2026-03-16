// src/controllers/ProductDetailController.ts
import { updateCartBadge } from "./SharedController.js";
import { ProductService } from "../services/ProductService.js";
import { CartService } from "../services/CartService.js";
import { renderProductList } from "../views/ProductCardView.js";
import { formatMoney } from "../utils/formatMoney.js";
export class ProductDetailController {
    constructor() {
        this.cartService = CartService.getInstance();
        // 1. Thêm các biến trạng thái cho Modal (để xử lý sản phẩm liên quan)
        this.pendingProductId = null;
        this.pendingAction = 'add';
        this.AVAILABLE_SIZES = ["38", "39", "40", "41", "42", "43"];
    }
    async init() {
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
        this.initSizeModalEvents(); // <--- MỚI THÊM
        updateCartBadge();
    }
    // ── Xử lý Sản Phẩm Chính (Main Product) ──────────────────────────────────
    initMainProductActions() {
        const btnCart = document.querySelector(".btn-cart");
        const btnBuy = document.querySelector(".btn-buy");
        // Nút Thêm vào giỏ (Sản phẩm chính)
        if (btnCart) {
            btnCart.addEventListener("click", async () => {
                const size = this.getSelectedSize();
                const qty = this.getQuantity();
                const pid = String(this.product._id || this.product.id);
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
                const qty = this.getQuantity();
                const pid = String(this.product._id || this.product.id);
                await this.cartService.addItem(pid, qty, size);
                updateCartBadge();
                window.location.href = "thanhtoan.html";
            });
        }
    }
    // ── Xử lý Sản Phẩm Liên Quan (Related Products) ──────────────────────────
    async initRelatedProducts() {
        const container = document.getElementById("relatedProductList");
        if (!container)
            return;
        const related = await ProductService.getRelated(this.product);
        container.innerHTML = renderProductList(related);
    }
    // Lắng nghe sự kiện click trong danh sách sản phẩm liên quan
    initRelatedProductsEvents() {
        const container = document.getElementById("relatedProductList");
        if (!container)
            return;
        container.addEventListener("click", (e) => {
            const target = e.target;
            const addBtn = target.closest(".btn-add-cart");
            const buyBtn = target.closest(".btn-buy-now");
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
    openSizeModal() {
        const modal = document.getElementById("sizeModal");
        const options = document.getElementById("sizeOptions");
        if (!modal || !options)
            return;
        options.innerHTML = this.AVAILABLE_SIZES.map(size => `<button class="size-select-btn" data-size="${size}">${size}</button>`).join("");
        modal.style.display = "flex";
    }
    initSizeModalEvents() {
        var _a;
        const modal = document.getElementById("sizeModal");
        const options = document.getElementById("sizeOptions");
        if (!modal || !options)
            return;
        options.addEventListener("click", async (e) => {
            const btn = e.target.closest(".size-select-btn");
            if (btn && this.pendingProductId) {
                const size = btn.dataset.size;
                // Luôn thêm 1 sản phẩm khi chọn từ list liên quan
                const title = await this.cartService.addItem(this.pendingProductId, 1, size);
                if (title) {
                    modal.style.display = "none";
                    updateCartBadge();
                    if (this.pendingAction === 'buy') {
                        window.location.href = "thanhtoan.html";
                    }
                    else {
                        alert(`Đã thêm "${title}" (Size: ${size}) vào giỏ hàng!`);
                    }
                }
            }
        });
        (_a = document.getElementById("closeSizeModal")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
            modal.style.display = "none";
        });
        window.addEventListener("click", (e) => {
            if (e.target === modal)
                modal.style.display = "none";
        });
    }
    // ── Các hàm phụ trợ (Render trang chi tiết) ──────────────────────────────
    populatePage() {
        const p = this.product;
        this.setText(".product-info h1", p.name);
        this.setText(".current-price", formatMoney(p.price));
        if (p.oldPrice)
            this.setText(".old-price", formatMoney(p.oldPrice));
        const mainImg = document.getElementById("mainImg");
        let rawPath = p.image || p.img || "";
        if (rawPath === "no image")
            rawPath = "";
        let finalSrc = "image/logo1.png";
        if (rawPath) {
            if (rawPath.startsWith("http")) {
                finalSrc = rawPath;
            }
            else {
                const cleanPath = rawPath.replace(/^public\//, "");
                finalSrc = `http://localhost:3000/${cleanPath}`;
            }
        }
        if (mainImg) {
            mainImg.src = finalSrc;
            mainImg.onerror = () => { mainImg.src = "image/logo1.png"; };
        }
        document.querySelectorAll(".thumbnail img").forEach((img) => {
            img.src = finalSrc;
            img.onerror = () => { img.src = "image/logo1.png"; };
        });
    }
    initThumbnailSwitch() {
        const thumbs = Array.from(document.querySelectorAll(".thumbnail"));
        const mainImg = document.getElementById("mainImg");
        if (!mainImg)
            return;
        thumbs.forEach((thumb) => {
            thumb.addEventListener("click", () => {
                var _a, _b;
                thumbs.forEach((t) => t.classList.remove("active"));
                thumb.classList.add("active");
                const src = (_b = (_a = thumb.querySelector("img")) === null || _a === void 0 ? void 0 : _a.src) !== null && _b !== void 0 ? _b : "";
                mainImg.src = src;
            });
        });
    }
    initSizeSelector() {
        const options = Array.from(document.querySelectorAll(".size-option"));
        options.forEach((opt) => {
            opt.addEventListener("click", () => {
                options.forEach((o) => o.classList.remove("active"));
                opt.classList.add("active");
            });
        });
    }
    initQuantityButtons() {
        const input = document.getElementById("product-qty");
        const minusBtn = document.querySelector(".qty-btn.minus");
        const plusBtn = document.querySelector(".qty-btn.plus");
        if (!input || !minusBtn || !plusBtn)
            return;
        minusBtn.addEventListener("click", () => {
            const val = parseInt(input.value, 10);
            if (val > 1)
                input.value = String(val - 1);
        });
        plusBtn.addEventListener("click", () => {
            input.value = String(parseInt(input.value, 10) + 1);
        });
    }
    getSelectedSize() {
        var _a, _b;
        return (_b = (_a = document.querySelector(".size-option.active")) === null || _a === void 0 ? void 0 : _a.innerText) !== null && _b !== void 0 ? _b : "40";
    }
    getQuantity() {
        const input = document.getElementById("product-qty");
        return input ? parseInt(input.value, 10) || 1 : 1;
    }
    setText(selector, value) {
        const el = document.querySelector(selector);
        if (el)
            el.textContent = value;
    }
}
//# sourceMappingURL=ProductDetailController.js.map