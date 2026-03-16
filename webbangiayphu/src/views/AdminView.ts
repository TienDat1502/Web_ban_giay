// src/views/AdminView.ts
// ─── Templates cho từng section của admin panel ─────────────────────────────

import type { AdminOrder, AdminUser, AdminCategory, DashboardStats, OrderStatus } from "../models/Admin.js";
import type { Product }       from "../models/Product.js";
import { formatMoney }   from "../utils/formatMoney.js";

// ── Status badge ──────────────────────────────────────────────────────────────
const STATUS_LABEL: Record<OrderStatus, string> = {
  pending   : "Chờ xử lý",
  delivery  : "Đang giao",
  completed : "Hoàn thành",
  cancel    : "Đã hủy",
};

const STATUS_CLASS: Record<OrderStatus, string> = {
  pending   : "status-pending",
  delivery  : "status-delivery",
  completed : "status-completed",
  cancel    : "status-cancel",
};

function statusBadge(status: OrderStatus): string {
  return `<span class="badge ${STATUS_CLASS[status]}">${STATUS_LABEL[status]}</span>`;
}

// ── Status dropdown (inline trong table) ──────────────────────────────────────
function statusDropdown(orderId: string, current: OrderStatus): string {
  return `
    <select class="status-select" data-order-id="${orderId}" style="border:1px solid #eee; border-radius:6px; padding:5px 8px; font-size:13px; cursor:pointer;">
      <option value="pending"   ${current === "pending"   ? "selected" : ""}>Chờ xử lý</option>
      <option value="delivery"  ${current === "delivery"  ? "selected" : ""}>Đang giao</option>
      <option value="completed" ${current === "completed" ? "selected" : ""}>Hoàn thành</option>
      <option value="cancel"    ${current === "cancel"    ? "selected" : ""}>Đã hủy</option>
    </select>`;
}

// ── Dashboard stats cards ────────────────────────────────────────────────────
export function renderStatsCards(stats: DashboardStats): string {
  return `
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(39,174,96,0.1); color:#27ae60;"><i class="fas fa-wallet"></i></div>
      <div class="stat-info"><h4>Doanh thu</h4><span>${formatMoney(stats.revenue)}</span></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(52,152,219,0.1); color:#3498db;"><i class="fas fa-shopping-bag"></i></div>
      <div class="stat-info"><h4>Đơn hàng</h4><span>${stats.orders.toLocaleString()}</span></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(241,196,15,0.1); color:#f1c40f;"><i class="fas fa-box"></i></div>
      <div class="stat-info"><h4>Sản phẩm</h4><span>${stats.products}</span></div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(155,89,182,0.1); color:#9b59b6;"><i class="fas fa-user-friends"></i></div>
      <div class="stat-info"><h4>Thành viên</h4><span>${stats.members.toLocaleString()}</span></div>
    </div>`;
}

// ── Dashboard: recent orders table rows ──────────────────────────────────────
export function renderRecentOrderRows(orders: AdminOrder[]): string {
  return orders.map((o) => `
    <tr>
      <td>${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.date}</td>
      <td>${formatMoney(o.total)}</td>
      <td>${statusBadge(o.status)}</td>
    </tr>`
  ).join("");
}

// ── Orders section: full table rows ──────────────────────────────────────────
export function renderOrderRows(orders: AdminOrder[]): string {
  return orders.map((o) => `
    <tr>
      <td>${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.phone}</td>
      <td><strong>${formatMoney(o.total)}</strong></td>
      <td>${o.payment}</td>
      <td>${statusDropdown(o.id, o.status)}</td>
      <td><button class="btn btn-edit" data-action="order-detail" data-order-id="${o.id}">Chi tiết</button></td>
    </tr>`
  ).join("");
}

// ── Products section: table rows ──────────────────────────────────────────────
export function renderAdminProductRows(products: Product[]): string {
  return products.map((p) => `
    <tr>
      <td><img src="${p.image}" class="img-preview" onerror="this.src='image/logo1.png'"></td>
      <td><strong>${p.name}</strong></td>
      <td style="text-transform:uppercase;">${p.brand}</td>
      <td><span class="badge" style="background:#f1f5f9;">${p.category.toUpperCase()}</span></td>
      <td><span style="color:#e74c3c; font-weight:700;">${formatMoney(p.price)}</span></td>
      <td>
        <button class="btn btn-edit"   data-action="product-edit"   data-product-id="${p.id}"><i class="fas fa-pen"></i> Sửa</button>
        <button class="btn btn-delete" data-action="product-delete" data-product-id="${p.id}"><i class="fas fa-trash"></i> Xóa</button>
      </td>
    </tr>`
  ).join("");
}

// ── Categories section: table rows ───────────────────────────────────────────
export function renderCategoryRows(categories: AdminCategory[]): string {
  return categories.map((c) => `
    <tr>
      <td>${c.id}</td>
      <td>${c.name}</td>
      <td>${c.description}</td>
      <td>
        <button class="btn btn-edit"   data-action="cat-edit"   data-cat-id="${c.id}"><i class="fas fa-pen"></i> Sửa</button>
        <button class="btn btn-delete" data-action="cat-delete" data-cat-id="${c.id}"><i class="fas fa-trash"></i> Xóa</button>
      </td>
    </tr>`
  ).join("");
}

// ── Accounts section: table rows ──────────────────────────────────────────────
export function renderUserRows(users: AdminUser[]): string {
  return users.map((u) => {
    const roleBadge = u.role === "admin"
      ? `<span class="badge" style="background:#1a1d20; color:#fff;">Quản trị</span>`
      : `<span class="badge" style="background:#eee;">Khách hàng</span>`;

    const actionBtn = u.role === "admin"
      ? `-`
      : `<button class="btn btn-delete" data-action="user-lock" data-username="${u.username}">Khóa</button>`;

    return `
      <tr>
        <td>${u.username}</td>
        <td>${u.email}</td>
        <td>${roleBadge}</td>
        <td>${u.joinDate}</td>
        <td>${actionBtn}</td>
      </tr>`;
  }).join("");
}
