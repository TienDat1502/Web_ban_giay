// src/services/OrderService.ts
import { ApiService } from "./APIService.js";
import type { Order, ShippingMethod } from "../models/Order.js";
import { CartService }           from "./CartService.js";

const ORDER_KEY   = "lastOrder";
const HISTORY_KEY = "orderHistory";

export class OrderService extends ApiService {
  private static instance: OrderService;

  /** Gửi đơn hàng lên JSON Server thông qua ApiService */
  async createOrder(orderData: any) {
    return await this.post('/orders', orderData);
  }

  public static getInstance(): OrderService {
    if (!OrderService.instance) {
      OrderService.instance = new OrderService();
    }
    return OrderService.instance;
  }

  /** Xây dựng đối tượng Order từ thông tin form và giỏ hàng */
  static buildOrder(params: {
    name           : string;
    phone          : string;
    email          : string;
    address        : string;
    paymentLabel   : string;
    shippingMethod : ShippingMethod;
    totalFormatted : string;
  }): Order {
    const orderId = "DH" + Date.now().toString().slice(-6);
    
    // ĐÚNG: Gọi qua getInstance() để lấy dữ liệu giỏ hàng hiện tại
    const cartService = CartService.getInstance();
    const cartItems = cartService.getCart();

    return {
      orderNumber : orderId,
      customer: {
        name   : params.name,
        phone  : params.phone,
        email  : params.email,
        address: params.address,
      },
      items   : cartItems,
      total   : params.totalFormatted,
      payment : params.paymentLabel,
      shipping: params.shippingMethod,
      status  : "pending",             // THÊM TRƯỜNG NÀY
      date    : new Date().toISOString()
    };
  }

  /** Persist đơn hàng vào localStorage và xóa sạch giỏ hàng */
  static saveOrder(order: Order): void {
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    
    // ĐÚNG: Gọi qua getInstance() để làm trống giỏ hàng sau khi đặt
    CartService.getInstance().clearCart();
  }

  /** Lấy thông tin đơn hàng vừa đặt thành công */
  static getLastOrder(): Order | null {
    try {
      const raw = localStorage.getItem(ORDER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /** Lưu lịch sử đơn hàng của người dùng (tối đa 10 đơn gần nhất) */
  static saveToHistory(order: Order): void {
    try {
      const history: Array<{ orderNumber: string; date: string; total: string; status: string }> =
        JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");

      history.unshift({
        orderNumber: order.orderNumber,
        date       : new Date().toISOString(),
        total      : order.total,
        status     : "pending",
      });

      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 10)));
    } catch (e) {
      console.error("[OrderService] Lưu lịch sử thất bại:", e);
    }
  }
}