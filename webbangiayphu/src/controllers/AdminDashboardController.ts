// src/controllers/AdminDashboardController.ts

import { AdminService } from "../services/AdminService.js";
import type { DashboardStats, AdminOrder } from "../models/Admin.js";

export class AdminDashboardController {
    async init(): Promise<void> {
        try {
            const stats = await AdminService.getStats();
            const recentOrders = await AdminService.getAllOrders();
            this.renderStats(stats);

            // Lấy 5 đơn mới nhất (Backend đã sort sẵn, chỉ cần slice)
            const latestOrders = recentOrders.slice(0, 5);
            this.renderRecentOrders(latestOrders); 
        } catch (error) {
            console.error("Lỗi cập nhật Dashboard:", error);
        }
    }

    private renderStats(stats: DashboardStats): void {
        const statsContainers = document.querySelectorAll('.display-6');
        if (statsContainers.length >= 4) {
            if (statsContainers[0]) statsContainers[0].innerHTML = stats.products.toString();
            if (statsContainers[1]) statsContainers[1].innerHTML = stats.orders.toString();
            if (statsContainers[2]) statsContainers[2].innerHTML = stats.members.toString();
            
            if (statsContainers[3]) {
                const revenueInMillion = (stats.revenue / 1000000).toFixed(1);
                statsContainers[3].innerHTML = `${revenueInMillion}tr`;
            }
        }
    }

    private renderRecentOrders(orders: AdminOrder[]): void {
        const tbody = document.getElementById('recent-orders-list');
        if (!tbody) return;

        if (orders.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4" class="text-center">Chưa có đơn hàng nào.</td></tr>`;
            return;
        }

        tbody.innerHTML = orders.map(order => this.createOrderRow(order)).join('');
    }

    private createOrderRow(order: any): string { 
        let badgeClass = "bg-secondary";
        let statusText = "Chờ xử lý";

        // Xử lý trạng thái
        if (order.status === "completed" || order.status === "Đã giao") {
            badgeClass = "bg-success"; statusText = "Đã giao";
        } else if (order.status === "delivery" || order.status === "Đang giao") {
            badgeClass = "bg-warning text-dark"; statusText = "Đang giao";
        } else if (order.status === "pending" || order.status === "Chờ xử lý") {
            badgeClass = "bg-info text-dark"; statusText = "Chờ xử lý";
        } else if (order.status === "cancel" || order.status === "Đã hủy") {
            badgeClass = "bg-danger"; statusText = "Đã hủy";
        }

        // --- SỬA LOGIC HIỂN THỊ TÊN KHÁCH HÀNG ---
        let customerName = "Khách vãng lai";
        
        // Ưu tiên 1: Lấy tên từ object customer (nếu có)
        if (order.customer && order.customer.name) {
            customerName = order.customer.name;
        } 
        // Ưu tiên 2: Lấy tên từ trường phẳng 'name' (do Backend vừa thêm)
        else if (order.name) {
            customerName = order.name;
        }
        // Ưu tiên 3: Lấy email nếu không có tên
        else if (order.user_email) {
            customerName = order.user_email;
        }
        // -------------------------------------------

        const orderDate = (order.date || order.created_at) ? new Date(order.date || order.created_at).toLocaleDateString('vi-VN') : "N/A";

        return `
            <tr>
                <td>#${String(order.id || order._id).slice(-6).toUpperCase()}</td>
                <td>${customerName}</td>
                <td>${orderDate}</td>
                <td><span class="badge ${badgeClass}">${statusText}</span></td>
            </tr>
        `;
    }
}