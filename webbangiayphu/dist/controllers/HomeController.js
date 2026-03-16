// src/controllers/HomeController.ts
import { updateCartBadge } from "./SharedController.js";
import { ProductService } from "../services/ProductService.js";
import { CategoryService } from "../services/CategoryService.js";
import { renderProductList } from "../views/ProductCardView.js";
import { CartService } from "../services/CartService.js";
export class HomeController {
    constructor() {
        this.currentSlide = 0;
        this.autoplayTimer = null;
        this.isInitialized = false;
        // SỬA: Dùng string cho ID (MongoDB) và thêm biến Action
        this.pendingProductId = null;
        this.pendingAction = 'add';
        this.AVAILABLE_SIZES = ["38", "39", "40", "41", "42", "43"];
    }
    async init() {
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
    initEvents() {
        document.addEventListener("click", async (e) => {
            const target = e.target;
            const addBtn = target.closest(".btn-add-cart");
            const buyBtn = target.closest(".btn-buy-now");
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
        // Khi khách chọn 1 size cụ thể
        options.addEventListener("click", async (e) => {
            const btn = e.target.closest(".size-select-btn");
            if (btn && this.pendingProductId) {
                const size = btn.dataset.size;
                // Gọi Service thêm vào giỏ
                const title = await CartService.getInstance().addItem(this.pendingProductId, 1, size);
                if (title) {
                    modal.style.display = "none";
                    updateCartBadge();
                    // KIỂM TRA HÀNH ĐỘNG ĐỂ ĐIỀU HƯỚNG
                    if (this.pendingAction === 'buy') {
                        // Nếu là Mua ngay -> Chuyển sang thanh toán
                        window.location.href = "thanhtoan.html";
                    }
                    else {
                        // Nếu là Thêm giỏ -> Chỉ báo thành công
                        alert(`Đã thêm "${title}" (Size: ${size}) vào giỏ hàng!`);
                    }
                }
                else {
                    alert("Lỗi: Không tìm thấy sản phẩm!");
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
    // ── Slideshow Logic (ĐÃ FIX LỖI ĐỎ TERMINAL) ────────────────────────────
    getSlides() { return Array.from(document.querySelectorAll(".slide")); }
    getDots() { return Array.from(document.querySelectorAll(".nav-dot")); }
    showSlide(index) {
        var _a, _b;
        const slides = this.getSlides();
        const dots = this.getDots();
        if (!slides.length)
            return;
        // Reset active
        slides.forEach((s) => s.classList.remove("active"));
        dots.forEach((d) => d.classList.remove("active"));
        // Tính toán index
        this.currentSlide = (index + slides.length) % slides.length;
        // Active slide (Thêm kiểm tra tồn tại để tránh lỗi undefined)
        (_a = slides[this.currentSlide]) === null || _a === void 0 ? void 0 : _a.classList.add("active");
        (_b = dots[this.currentSlide]) === null || _b === void 0 ? void 0 : _b.classList.add("active");
    }
    startAutoplay() {
        if (this.autoplayTimer)
            clearInterval(this.autoplayTimer);
        this.autoplayTimer = setInterval(() => this.showSlide(this.currentSlide + 1), 5000);
    }
    initSlideshow() {
        const nextBtn = document.querySelector(".nav-arrow.next");
        const prevBtn = document.querySelector(".nav-arrow.prev");
        if (nextBtn)
            nextBtn.addEventListener("click", () => { this.showSlide(this.currentSlide + 1); this.startAutoplay(); });
        if (prevBtn)
            prevBtn.addEventListener("click", () => { this.showSlide(this.currentSlide - 1); this.startAutoplay(); });
        this.getDots().forEach((dot) => {
            dot.addEventListener("click", () => {
                var _a;
                const slideIndex = parseInt((_a = dot.getAttribute("data-slide")) !== null && _a !== void 0 ? _a : "0", 10);
                this.showSlide(slideIndex);
                this.startAutoplay();
            });
        });
        this.startAutoplay();
    }
    // ── Render Sections ───────────────────────────────────────────────────────
    async renderHomeSections() {
        const [newArrivals, hotProducts, allProducts] = await Promise.all([
            ProductService.getNewArrivals(),
            ProductService.getHotProducts(),
            ProductService.getAll()
        ]);
        this.renderSection("newArrivalList", renderProductList(newArrivals));
        this.renderSection("lookingList", renderProductList(hotProducts));
        this.renderSection("productList", renderProductList(allProducts.slice(0, 8)));
        this.renderBrandLogos();
        this.renderCategories();
    }
    renderSection(id, html) {
        const el = document.getElementById(id);
        if (el)
            el.innerHTML = html;
    }
    renderBrandLogos() {
        const el = document.getElementById("brandList");
        if (!el)
            return;
        el.innerHTML = CategoryService.getBrandLogos()
            .map((logo) => `<div class="brand-card"><img src="${logo}"></div>`)
            .join("");
    }
    async renderCategories() {
        const el = document.getElementById("categoryList");
        if (!el)
            return;
        const categories = await CategoryService.getAll();
        el.innerHTML = categories
            .map((cat) => `
          <div class="category-card" onclick="window.location.href='category.html?cat=${cat.id}'">
            <i class="fas ${cat.icon} fa-3x" style="color: ${cat.color};"></i>
            <span>${cat.name}</span>
          </div>`).join("");
    }
}
//# sourceMappingURL=HomeController.js.map