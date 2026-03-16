// src/controllers/AdminOrderController.ts
import { AdminService } from "../services/AdminService.js";
import { formatMoney } from "../utils/formatMoney.js";
export class AdminOrderController {
    constructor() {
        this.currentOrderId = null;
    }
    async init() {
        const path = window.location.pathname;
        if (path.includes("admin-order-detail.html")) {
            await this.renderDetail();
            this.bindEvents();
        }
        else {
            await this.renderList();
        }
    }
    async renderList() {
        const orders = await AdminService.getAllOrders();
        const tbody = document.getElementById('admin-order-list');
        if (!tbody)
            return;
        tbody.innerHTML = [...orders].reverse().map(order => {
            var _a, _b, _c;
            const o = order;
            // --- MAPPING DỮ LIỆU ---
            const id = o._id || o.id;
            // Khách hàng: Có thể nằm trong object `customer` hoặc nằm phẳng bên ngoài
            const email = ((_a = o.customer) === null || _a === void 0 ? void 0 : _a.email) || o.user_email || o.email || "Khách vãng lai";
            const phone = ((_b = o.customer) === null || _b === void 0 ? void 0 : _b.phone) || o.phone || "N/A";
            const address = ((_c = o.customer) === null || _c === void 0 ? void 0 : _c.address) || o.address || "N/A";
            // Ngày tháng
            const dateVal = o.created_at || o.date;
            const dateStr = dateVal ? new Date(dateVal).toLocaleDateString('vi-VN') : "N/A";
            // Tổng tiền
            let total = o.total_amount || o.total || 0;
            if (typeof total === 'string')
                total = Number(total.replace(/[^0-9]/g, ''));
            return `
                <tr>
                    <td style="font-size: 12px; color: #666;">#${String(id).slice(-6)}</td>
                    <td>${email}</td>
                    <td>${phone}</td>
                    <td><span style="display:inline-block; max-width:150px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${address}</span></td>
                    <td>${dateStr}</td>
                    <td class="text-end fw-bold">${formatMoney(Number(total))}</td>
                    <td><span class="badge ${this.getStatusBadge(o.status)}">${this.translateStatus(o.status)}</span></td>
                    <td class="text-center">
                        <a href="admin-order-detail.html?id=${id}" class="btn btn-sm btn-primary">Xem</a>
                    </td>
                </tr>
            `;
        }).join('');
    }
    async renderDetail() {
        var _a, _b, _c;
        const params = new URLSearchParams(window.location.search);
        this.currentOrderId = params.get("id");
        if (!this.currentOrderId)
            return;
        const orders = await AdminService.getAllOrders();
        // Tìm order bằng cả _id (MongoDB) và id (String)
        const order = orders.find(o => String(o._id) === this.currentOrderId || String(o.id) === this.currentOrderId);
        if (!order) {
            alert("Không tìm thấy đơn hàng!");
            window.location.href = "admin-order.html";
            return;
        }
        // Cập nhật lại ID chính xác để dùng cho nút bấm
        this.currentOrderId = String(order._id || order.id);
        const o = order;
        // Render ID
        const detailIdEl = document.getElementById("detail-order-id");
        if (detailIdEl)
            detailIdEl.innerText = String(this.currentOrderId).slice(-8).toUpperCase();
        // Render Thông tin khách
        const custInfo = document.getElementById("customer-info");
        if (custInfo) {
            const email = ((_a = o.customer) === null || _a === void 0 ? void 0 : _a.email) || o.user_email || "N/A";
            const phone = ((_b = o.customer) === null || _b === void 0 ? void 0 : _b.phone) || o.phone || "N/A";
            const address = ((_c = o.customer) === null || _c === void 0 ? void 0 : _c.address) || o.address || "N/A";
            custInfo.innerHTML = `
                <h5 class="card-title text-primary">Thông tin khách hàng</h5>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Số điện thoại:</strong> ${phone}</p>
                <p><strong>Địa chỉ nhận hàng:</strong> ${address}</p>
            `;
        }
        // Render Thông tin thanh toán
        const orderSummary = document.getElementById("order-summary");
        if (orderSummary) {
            let total = o.total_amount || o.total || 0;
            if (typeof total === 'string')
                total = Number(total.replace(/[^0-9]/g, ''));
            const dateVal = o.created_at || o.date;
            orderSummary.innerHTML = `
                <h5 class="card-title text-primary">Thông tin thanh toán</h5>
                <p><strong>Ngày tạo:</strong> ${new Date(dateVal).toLocaleString('vi-VN')}</p>
                <p><strong>Phương thức:</strong> ${o.payment_method || o.payment || "COD"}</p>
                <p><strong>Trạng thái:</strong> <span class="badge ${this.getStatusBadge(o.status)}">${this.translateStatus(o.status)}</span></p>
                <p class="h4 text-danger mt-3"><strong>Tổng tiền:</strong> ${formatMoney(Number(total))}</p>
            `;
        }
        // Render Danh sách sản phẩm
        const itemBody = document.getElementById("order-items-list");
        if (itemBody && o.items) {
            const baseUrl = "http://localhost:3000";
            itemBody.innerHTML = o.items.map((item) => {
                // Xử lý ảnh
                let img = item.image || item.img || "image/logo1.png";
                if (!img.startsWith('http')) {
                    img = `${baseUrl}/${img.replace(/^public\//, "").replace(/^\//, "")}`;
                }
                return `
                    <tr>
                        <td class="text-start">
                            <img src="${img}" width="60" class="me-2 rounded" onerror="this.src='image/logo1.png'">
                            ${item.name || item.title} (Size: ${item.size})
                        </td>
                        <td>${item.quantity}</td>
                        <td>${formatMoney(item.price)}</td>
                        <td class="fw-bold">${formatMoney(item.price * item.quantity)}</td>
                    </tr>
                `;
            }).join('');
        }
        this.updateButtonsUI(o.status);
    }
    bindEvents() {
        const btnComplete = document.getElementById("btn-complete-order");
        const btnCancel = document.getElementById("btn-cancel-order");
        btnComplete === null || btnComplete === void 0 ? void 0 : btnComplete.addEventListener("click", async () => {
            if (this.currentOrderId && confirm("Xác nhận đơn hàng đã giao thành công?")) {
                await this.updateOrderStatus("completed");
            }
        });
        btnCancel === null || btnCancel === void 0 ? void 0 : btnCancel.addEventListener("click", async () => {
            if (this.currentOrderId && confirm("Bạn có chắc chắn muốn hủy đơn hàng này?")) {
                await this.updateOrderStatus("cancel");
            }
        });
    }
    async updateOrderStatus(newStatus) {
        if (!this.currentOrderId)
            return;
        try {
            await AdminService.updateOrderStatus(this.currentOrderId, newStatus);
            alert("Cập nhật trạng thái thành công!");
            window.location.reload();
        }
        catch (error) {
            console.error(error);
            alert("Lỗi khi cập nhật trạng thái!");
        }
    }
    updateButtonsUI(status) {
        const btnComplete = document.getElementById("btn-complete-order");
        const btnCancel = document.getElementById("btn-cancel-order");
        if (btnComplete && btnCancel) {
            if (status === "completed" || status === "cancel") {
                btnComplete.disabled = true;
                btnCancel.disabled = true;
                btnComplete.innerText = status === "completed" ? "Đã hoàn thành" : "Hoàn thành";
                btnCancel.innerText = status === "cancel" ? "Đã hủy" : "Hủy đơn";
            }
        }
    }
    getStatusBadge(status) {
        const badges = {
            "pending": "bg-warning text-dark",
            "delivery": "bg-info text-dark",
            "completed": "bg-success",
            "cancel": "bg-danger"
        };
        return badges[status] || "bg-secondary";
    }
    translateStatus(status) {
        const map = {
            "pending": "Chờ xử lý",
            "delivery": "Đang giao",
            "completed": "Đã giao hàng",
            "cancel": "Đã hủy"
        };
        return map[status] || status;
    }
}
//# sourceMappingURL=AdminOrderController.js.map