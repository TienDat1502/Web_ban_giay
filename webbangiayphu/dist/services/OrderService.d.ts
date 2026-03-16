import { ApiService } from "./APIService.js";
import type { Order, ShippingMethod } from "../models/Order.js";
export declare class OrderService extends ApiService {
    private static instance;
    /** Gửi đơn hàng lên JSON Server thông qua ApiService */
    createOrder(orderData: any): Promise<unknown>;
    static getInstance(): OrderService;
    /** Xây dựng đối tượng Order từ thông tin form và giỏ hàng */
    static buildOrder(params: {
        name: string;
        phone: string;
        email: string;
        address: string;
        paymentLabel: string;
        shippingMethod: ShippingMethod;
        totalFormatted: string;
    }): Order;
    /** Persist đơn hàng vào localStorage và xóa sạch giỏ hàng */
    static saveOrder(order: Order): void;
    /** Lấy thông tin đơn hàng vừa đặt thành công */
    static getLastOrder(): Order | null;
    /** Lưu lịch sử đơn hàng của người dùng (tối đa 10 đơn gần nhất) */
    static saveToHistory(order: Order): void;
}
//# sourceMappingURL=OrderService.d.ts.map