import { ProductService } from "./ProductService.js";
const VOUCHERS = {
    WELCOME10: { type: "percent", value: 10, desc: "Giảm 10%" },
    FREESHIP: { type: "fixed", value: 30000, desc: "Miễn phí ship" },
    SAVE50K: { type: "fixed", value: 50000, minOrder: 500000, desc: "Giảm 50K" },
    SUMMER20: { type: "percent", value: 20, minOrder: 1000000, desc: "Giảm 20%" },
};
const STORAGE_KEY = "cart";
export class CartService {
    static getInstance() {
        if (!CartService.instance) {
            CartService.instance = new CartService();
        }
        return CartService.instance;
    }
    getCart() {
        var _a;
        try {
            return JSON.parse((_a = localStorage.getItem(STORAGE_KEY)) !== null && _a !== void 0 ? _a : "[]");
        }
        catch (_b) {
            return [];
        }
    }
    saveCart(cart) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }
    async addItem(productId, quantity = 1, size = "40") {
        const product = await ProductService.getById(productId);
        if (!product)
            return null;
        const cart = this.getCart();
        const existing = cart.find((i) => String(i.id) === String(productId) && i.size === size);
        // --- SỬA LỖI ẢNH TẠI ĐÂY ---
        // Backend trả về 'image', Model Frontend cũ dùng 'img'. Ta lấy cả 2 để an toàn.
        const productImage = product.image || product.img || "no-image.png";
        if (existing) {
            existing.quantity += quantity;
        }
        else {
            cart.push({
                id: String(product._id || product.id),
                name: product.name,
                price: product.price,
                image: productImage, // Đã sửa
                quantity,
                size,
            });
        }
        this.saveCart(cart);
        return product.name;
    }
    async changeQuantity(id, size, delta) {
        const cart = this.getCart();
        const item = cart.find((i) => String(i.id) === String(id) && i.size === size);
        if (!item)
            return;
        item.quantity += delta;
        if (item.quantity < 1) {
            await this.removeItem(id, size);
            return;
        }
        this.saveCart(cart);
    }
    async removeItem(id, size) {
        let cart = this.getCart();
        cart = cart.filter(item => !(String(item.id) === String(id) && String(item.size) === String(size)));
        this.saveCart(cart);
    }
    clearCart() {
        localStorage.removeItem(STORAGE_KEY);
    }
    getSubtotal() {
        return this.getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
    }
    getTotalQuantity() {
        return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
    }
    applyVoucher(code) {
        const voucher = VOUCHERS[code.toUpperCase()];
        if (!voucher)
            return { error: "Mã giảm giá không hợp lệ!" };
        const subtotal = this.getSubtotal();
        if (voucher.minOrder && subtotal < voucher.minOrder) {
            return { error: `Đơn hàng tối thiểu ${voucher.minOrder.toLocaleString()}₫!` };
        }
        const discount = voucher.type === "percent"
            ? Math.floor((subtotal * voucher.value) / 100)
            : voucher.value;
        return { discount, desc: voucher.desc };
    }
}
//# sourceMappingURL=CartService.js.map