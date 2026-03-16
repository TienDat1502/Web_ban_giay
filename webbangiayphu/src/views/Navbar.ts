// src/views/NavbarView.ts
import type { User } from "../models/User.js";

export class NavbarView {
    /**
     * Render phần tài khoản ở góc trên bên phải (khớp với .header-top-right)
     */
    renderUserAccount(user: User | false): string {
        if (!user) {
            // Khi chưa đăng nhập: hiện Đăng nhập / Đăng ký
            return `
                <a href="login.html"><i class="fas fa-user"></i> Đăng nhập</a>
                <a href="register.html"><i class="fas fa-user-plus"></i> Đăng ký</a>
            `;
        }

        // Khi đã đăng nhập thành công: hiện Xin chào + Tên
        return `
        <div class="user-info-logged" style="display: flex; align-items: center; gap: 15px; color: white;">
            <a href="order_history.html" style="color: white; text-decoration: none; font-weight: 600;">
                <i class="fas fa-user-circle"></i> Xin chào, ${user.name}
            </a>
            
            ${user.role === 'admin' ? `
                <a href="admin.html" style="color: #f1c40f; border-left: 1px solid #444; padding-left: 10px;">
                    <i class="fas fa-user-shield"></i> Admin
                </a>
            ` : ''}
            <a href="#" id="logout-link" style="color: #ff7675; border-left: 1px solid #444; padding-left: 10px;">
                <i class="fas fa-sign-out-alt"></i> Đăng xuất
            </a>
        </div>
    `;
    }

    /**
     * Render danh sách menu chính (khớp với .nav-list)
     */
    renderNavList(): string {
        return `
            <li><a href="index.html">Trang chủ</a></li>
            <li><a href="category.html?cat=fg">Cỏ Tự Nhiên</a></li>
            <li><a href="category.html?cat=tf">Cỏ Nhân Tạo</a></li>
            <li><a href="category.html?cat=ic">Futsal</a></li>
            <li><a href="category.html?cat=mizuno">Mizuno</a></li>
            <li><a href="category.html?cat=accessories">Phụ kiện</a></li>
        `;
    }
}