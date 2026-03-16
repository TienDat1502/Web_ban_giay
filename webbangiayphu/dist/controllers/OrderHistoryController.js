// src/controllers/OrderHistoryController.ts
import { UserService } from "../services/UserService.js";
import { formatMoney } from "../utils/formatMoney.js";
export class OrderHistoryController {
    constructor() {
        this.userService = UserService.getInstance();
    }
    async init() {
        const user = this.userService.getLoginState('user');
        if (!user) {
            window.location.href = "login.html";
            return;
        }
        const params = new URLSearchParams(window.location.search);
        const orderId = params.get("id");
        if (orderId) {
            await this.renderOrderDetail(orderId);
        }
        else {
            await this.renderOrderList(user.email);
        }
    }
    async renderOrderList(email) {
        // ... (Giữ nguyên phần render list của bạn ở câu trả lời trước) ...
        // Bạn có thể giữ nguyên code cũ của hàm này
        const tbody = document.getElementById("full-order-history-list");
        if (!tbody)
            return;
        try {
            const response = await fetch(`http://localhost:3000/orders?customer.email=${email}`);
            const allOrders = await response.json();
            const sortedOrders = allOrders.reverse();
            tbody.innerHTML = sortedOrders.map((o) => {
                const id = o._id || o.id;
                let rawTotal = o.total_amount || o.total || 0;
                if (typeof rawTotal === 'string')
                    rawTotal = Number(rawTotal.replace(/[^0-9]/g, ''));
                const rawDate = o.created_at || o.date;
                return `
                <tr onclick="window.location.href='order_history.html?id=${id}'" 
                    style="cursor: pointer; display: table; width: 100%; table-layout: fixed; border-bottom: 1px solid #eee;">
                    <td style="padding: 15px; text-align: left; width: 25%; font-weight: 600; color: #1e3a8a;">
                        #${String(id).slice(-6).toUpperCase()}
                    </td>
                    <td style="padding: 15px; text-align: center; width: 25%;">${new Date(rawDate).toLocaleDateString('vi-VN')}</td>
                    <td style="padding: 15px; text-align: center; width: 25%; font-weight: bold; color: #d9534f;">
                        ${formatMoney(Number(rawTotal))}
                    </td>
                    <td style="padding: 15px; text-align: right; width: 25%;">
                        <span class="badge ${this.getStatusBadge(o.status)}" 
                              style="padding: 6px 12px; border-radius: 4px; color: white; font-size: 0.75rem; font-weight: 600; display: inline-block; min-width: 100px; text-align: center;">
                            ${this.translateStatus(o.status)}
                        </span>
                    </td>
                </tr>
            `;
            }).join('');
        }
        catch (error) {
            tbody.innerHTML = `<tr><td colspan="4" class="text-center py-4">Lỗi tải dữ liệu.</td></tr>`;
        }
    }
    // SỬA HÀM NÀY ĐỂ HIỆN SẢN PHẨM VÀ ẢNH
    async renderOrderDetail(id) {
        var _a, _b;
        const container = document.querySelector(".order-details-card");
        if (!container)
            return;
        try {
            const res = await fetch(`http://localhost:3000/orders/${id}`);
            // Nếu API trả về lỗi 404 hoặc 500
            if (!res.ok)
                throw new Error("Order not found");
            const order = await res.json();
            const rawDate = order.created_at || order.date;
            // Xử lý tổng tiền
            let rawTotal = order.total_amount || order.total || 0;
            if (typeof rawTotal === 'string')
                rawTotal = Number(rawTotal.replace(/[^0-9]/g, ''));
            container.innerHTML = `
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h3>Chi tiết đơn hàng #${String(order._id || order.id).slice(-6).toUpperCase()}</h3>
                    <a href="order_history.html" class="btn btn-outline-secondary btn-sm">Quay lại lịch sử</a>
                </div>
                <div class="mb-4 p-3 bg-light rounded">
                    <p><strong>Ngày đặt:</strong> ${new Date(rawDate).toLocaleString('vi-VN')}</p>
                    <p><strong>Người nhận:</strong> ${((_a = order.customer) === null || _a === void 0 ? void 0 : _a.name) || order.user_email || "N/A"}</p>
                    <p><strong>Địa chỉ:</strong> ${((_b = order.customer) === null || _b === void 0 ? void 0 : _b.address) || order.address || "N/A"}</p>
                    <p><strong>Trạng thái:</strong> <span class="badge ${this.getStatusBadge(order.status)}">${this.translateStatus(order.status)}</span></p>
                </div>
                
                <h4 class="mb-3">Danh sách sản phẩm</h4>
                <table class="table align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>Sản phẩm</th>
                            <th class="text-center">Số lượng</th>
                            <th class="text-end">Thành tiền</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.items.map((item) => {
                // Xử lý ảnh sản phẩm
                let imgPath = item.image || item.img || "";
                if (imgPath && !imgPath.startsWith("http")) {
                    imgPath = `http://localhost:3000/${imgPath.replace(/^public\//, "").replace(/^\//, "")}`;
                }
                else if (!imgPath) {
                    imgPath = "image/logo1.png";
                }
                return `
                            <tr>
                                <td>
                                    <div class="d-flex align-items-center">
                                        <img src="${imgPath}" alt="sp" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; margin-right: 10px;" onerror="this.src='image/logo1.png'">
                                        <div>
                                            <div style="font-weight:600">${item.name}</div>
                                            <small class="text-muted">Size: ${item.size}</small>
                                        </div>
                                    </div>
                                </td>
                                <td class="text-center">${item.quantity}</td>
                                <td class="text-end fw-bold">${formatMoney(item.price * item.quantity)}</td>
                            </tr>
                            `;
            }).join('')}
                    </tbody>
                    <tfoot>
                        <tr>
                            <th colspan="2" class="text-end">Tổng cộng:</th>
                            <th class="text-end text-danger fs-4">${formatMoney(Number(rawTotal))}</th>
                        </tr>
                    </tfoot>
                </table>
            `;
        }
        catch (error) {
            console.error(error);
            container.innerHTML = `
                <div class="alert alert-danger text-center">
                    <i class="fas fa-exclamation-circle fa-2x mb-3"></i><br>
                    Không tìm thấy thông tin đơn hàng.<br>
                    <a href="order_history.html" class="btn btn-primary mt-3">Quay lại danh sách</a>
                </div>`;
        }
    }
    getStatusBadge(status) {
        switch (status) {
            case "pending": return "bg-warning text-dark";
            case "completed": return "bg-success";
            case "cancel": return "bg-danger";
            case "delivery": return "bg-info text-dark";
            default: return "bg-secondary";
        }
    }
    translateStatus(status) {
        const map = {
            "pending": "Chờ xác nhận",
            "completed": "Đã giao hàng",
            "cancel": "Đã hủy",
            "delivery": "Đang giao"
        };
        return map[status] || "Đang xử lý";
    }
}
//# sourceMappingURL=OrderHistoryController.js.map