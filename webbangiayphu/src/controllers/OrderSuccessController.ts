import type { IController }            from "./IController.js";
import { OrderService }               from "../services/OrderService.js";
import { UserService }                from "../services/UserService.js";
import { renderOrderSuccessItem }      from "../views/CartItemView.js";
import { formatMoney }                 from "../utils/formatMoney.js";
import { SHIPPING_FEES }              from "../models/Order.js";

export class OrderSuccessController implements IController {
  private userService = UserService.getInstance();

  async init(): Promise<void> {
    const order = OrderService.getLastOrder();

    if (!order || !order.items || order.items.length === 0) {
      window.location.href = "index.html";
      return;
    }

    // Hiển thị thông tin đơn hàng vừa đặt
    this.setText("orderNumber",     order.orderNumber);
    this.setText("customerName",    order.customer.name);
    this.setText("customerPhone",   order.customer.phone);
    this.setText("customerEmail",   order.customer.email);
    this.setText("notifyEmail",     order.customer.email);
    this.setText("shippingAddress", order.customer.address);
    this.setText("paymentMethod",   order.payment);
    
    const shippingText = order.shipping === "standard" ? "Giao hàng tiêu chuẩn" : 
                         order.shipping === "express" ? "Giao hàng nhanh" : "Giao hàng hỏa tốc";
    this.setText("shippingMethod",  shippingText);
    this.setText("shippingFee",     formatMoney(SHIPPING_FEES[order.shipping]));

    const itemsEl = document.getElementById("orderItemsList");
    if (itemsEl) {
      itemsEl.innerHTML = order.items.map(renderOrderSuccessItem).join("");
    }

    const subtotalValue = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    this.setText("subtotal",    formatMoney(subtotalValue));
    this.setText("totalAmount", order.total); 

  }

  // src/controllers/OrderSuccessController.ts

// src/controllers/OrderSuccessController.ts


  /**
   * Khớp các giá trị "pending", "completed", "cancel" từ db.json
   */
  private getStatusBadge(status: string): string {
    switch (status) {
      case "pending":   return "bg-warning text-dark"; // Màu vàng cho chờ duyệt
      case "completed": return "bg-success";           // Màu xanh cho hoàn thành/xác nhận
      case "cancel":    return "bg-danger";            // Màu đỏ cho đơn bị hủy
      default:          return "bg-secondary";
    }
  }

  private translateStatus(status: string): string {
    const statusMap: Record<string, string> = {
      "pending":   "Chờ xác nhận",
      "completed": "Đã xác nhận",
      "cancel":    "Đã hủy"
    };
    return statusMap[status] || "Đang xử lý";
  }

  private setText(id: string, value: string): void {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }
}