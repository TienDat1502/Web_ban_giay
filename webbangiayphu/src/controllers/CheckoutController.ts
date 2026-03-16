// src/controllers/CheckoutController.ts

import { CartService } from "../services/CartService.js";
import { OrderService } from "../services/OrderService.js";
import { UserService } from "../services/UserService.js";
import { renderCheckoutItem } from "../views/CartItemView.js";
import { formatMoney } from "../utils/formatMoney.js";
import type { IController } from "./IController.js";

export class CheckoutController implements IController {
    private cartService = CartService.getInstance();
    private orderService = OrderService.getInstance();
    private userService = UserService.getInstance();

    async init() {
        // 1. Kiểm tra giỏ hàng, nếu trống thì đá về trang chủ
        const cart = this.cartService.getCart();
        if (cart.length === 0) {
            alert("Không có sản phẩm nào để thanh toán!");
            window.location.href = "index.html";
            return;
        }

        this.renderOrderSummary(); // Hiển thị sản phẩm bên phải
        this.prefillUserInfo();    // Điền thông tin user nếu đã login
        this.attachOrderEvent();   // Xử lý sự kiện đặt hàng
    }

    /**
     * Hiển thị danh sách sản phẩm và tổng tiền trong giỏ hàng
     */
    private renderOrderSummary() {
        const cart = this.cartService.getCart();
        
        // Tìm thẻ HTML để hiển thị danh sách (ID phải khớp với thanhtoan.html)
        const container = document.getElementById("checkout-cart-items");
        
        // Tìm thẻ HTML hiển thị tiền
        const subtotalEl = document.getElementById("checkout-subtotal");
        const totalEl = document.getElementById("checkout-total");
        
        if (container) {
            container.innerHTML = cart.map(renderCheckoutItem).join("");
        }

        // Tính toán
        const totalAmount = this.cartService.getSubtotal();
        const shippingFee = 30000; // Phí ship cố định
        const finalTotal = totalAmount + shippingFee;

        if (subtotalEl) subtotalEl.innerText = formatMoney(totalAmount);
        if (totalEl) totalEl.innerText = formatMoney(finalTotal);
    }

    /**
     * Tự động điền thông tin vào form nếu user đã đăng nhập
     */
    private prefillUserInfo() {
        const user = this.userService.getLoginState('user');
        
        if (user) {
            const nameInput = document.getElementById("customer-name") as HTMLInputElement;
            const emailInput = document.getElementById("customer-email") as HTMLInputElement;
            
            // Tự động điền nếu input tồn tại
            if (nameInput) nameInput.value = user.name || "";
            if (emailInput) emailInput.value = user.email || "";
            
            // Nếu model User có lưu sẵn sđt/địa chỉ thì điền luôn (tuỳ chọn)
            const phoneInput = document.getElementById("customer-phone") as HTMLInputElement;
            const addressInput = document.getElementById("customer-address") as HTMLInputElement;
            
            if (phoneInput && user.phone) phoneInput.value = user.phone;
            if (addressInput && user.address) addressInput.value = user.address;
        }
    }

    /**
     * Gắn sự kiện cho form Đặt hàng
     */
    private attachOrderEvent() {
        const form = document.getElementById("checkout-form");
        
        form?.addEventListener("submit", async (e) => {
            e.preventDefault();

            // 1. Lấy dữ liệu từ các ô input
            const name = (document.getElementById("customer-name") as HTMLInputElement).value;
            const phone = (document.getElementById("customer-phone") as HTMLInputElement).value;
            const email = (document.getElementById("customer-email") as HTMLInputElement).value;
            const address = (document.getElementById("customer-address") as HTMLInputElement).value;
            const note = (document.getElementById("customer-note") as HTMLInputElement)?.value || "";
            
            // 2. Tính tổng tiền (Cộng phí ship)
            const finalTotal = this.cartService.getSubtotal() + 30000;

            // 3. Tạo object đơn hàng chuẩn
            const orderData = OrderService.buildOrder({
                name, 
                phone, 
                email, 
                address,
                paymentLabel: "Thanh toán khi nhận hàng (COD)",
                shippingMethod: "standard",
                totalFormatted: formatMoney(finalTotal)
            });

            // Gán thêm ghi chú (nếu Backend có hỗ trợ lưu)
            (orderData as any).note = note;

            try {
                // 4. Gửi đơn hàng lên Backend Node.js
                await this.orderService.createOrder(orderData);
                
                // --- CẬP NHẬT USER (LOGIC MỚI) ---
                // Nếu người dùng đã đăng nhập, cập nhật SĐT và Địa chỉ mới vào DB
                const currentUser = this.userService.getLoginState('user');
                if (currentUser && currentUser.id) {
                    await this.userService.updateUser(currentUser.id, {
                        phone: phone,
                        address: address
                    });
                }
                // ---------------------------------
                
                // 5. Lưu đơn hàng vào localStorage để trang Success hiển thị lại
                OrderService.saveOrder(orderData); 
                
                alert("Đặt hàng thành công! Thông tin của bạn đã được cập nhật.");
                window.location.href = "order-success.html"; 
            } catch (err) {
                console.error("Lỗi đặt hàng:", err);
                alert("Đã xảy ra lỗi kết nối hoặc server. Vui lòng thử lại sau!");
            }
        });
    }
}