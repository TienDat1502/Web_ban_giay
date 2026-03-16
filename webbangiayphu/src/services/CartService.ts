// src/services/CartService.ts
import type { CartItem, Voucher, VoucherMap } from "../models/Cart.js";
import { ProductService } from "./ProductService.js";

const VOUCHERS: VoucherMap = {
  WELCOME10 : { type: "percent", value: 10,     desc: "Giảm 10%" },
  FREESHIP  : { type: "fixed",   value: 30_000, desc: "Miễn phí ship" },
  SAVE50K   : { type: "fixed",   value: 50_000, minOrder: 500_000,   desc: "Giảm 50K" },
  SUMMER20  : { type: "percent", value: 20,     minOrder: 1_000_000, desc: "Giảm 20%" },
};

const STORAGE_KEY = "cart";

export class CartService {
  private static instance: CartService;

  public static getInstance(): CartService {
    if (!CartService.instance) {
      CartService.instance = new CartService();
    }
    return CartService.instance;
  }

  public getCart(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    } catch {
      return [];
    }
  }

  public saveCart(cart: CartItem[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  public async addItem(productId: number | string, quantity = 1, size = "40"): Promise<string | null> {
    const product = await ProductService.getById(productId);
    if (!product) return null;

    const cart = this.getCart();
    const existing = cart.find(
      (i) => String(i.id) === String(productId) && i.size === size
    );

    // --- SỬA LỖI ẢNH TẠI ĐÂY ---
    // Backend trả về 'image', Model Frontend cũ dùng 'img'. Ta lấy cả 2 để an toàn.
    const productImage = product.image || (product as any).img || "no-image.png";

    if (existing) {
      existing.quantity += quantity;
    } else {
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

  public async changeQuantity(id: number | string, size: string, delta: number): Promise<void> {
    const cart = this.getCart();
    const item = cart.find((i) => String(i.id) === String(id) && i.size === size);
    if (!item) return;
  
    item.quantity += delta;
    if (item.quantity < 1) {
      await this.removeItem(id, size);
      return;
    }
    this.saveCart(cart);
  }

  public async removeItem(id: number | string, size: string): Promise<void> {
    let cart = this.getCart();
    cart = cart.filter(item => 
      !(String(item.id) === String(id) && String(item.size) === String(size))
    );
    this.saveCart(cart);
  }

  public clearCart(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  public getSubtotal(): number {
    return this.getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  public getTotalQuantity(): number {
    return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  public applyVoucher(code: string): { discount: number; desc: string } | { error: string } {
    const voucher = VOUCHERS[code.toUpperCase()];
    if (!voucher) return { error: "Mã giảm giá không hợp lệ!" };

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