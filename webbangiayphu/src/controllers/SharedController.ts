// src/controllers/SharedController.ts

import { CartService } from "../services/CartService.js";
import { NavbarView } from "../views/Navbar.js";
import { UserService } from "../services/UserService.js";

/**
 * Cập nhật số badge giỏ hàng ở header.
 */
export function updateCartBadge(): void {
  const cartService = CartService.getInstance();
  const total = cartService.getTotalQuantity();
  
  document.querySelectorAll<HTMLElement>(".cart-count").forEach((badge) => {
    badge.textContent = String(total);
  });
}

/**
 * Event delegation cho toàn bộ product card trên page.
 */
export function listenProductCardActions(container: EventTarget = document): void {
  container.addEventListener("click", async (e: Event) => {
    const target = e.target as HTMLElement;
    const cartService = CartService.getInstance();

    const addBtn = target.closest<HTMLElement>(".btn-add-cart");
    const buyBtn = target.closest<HTMLElement>(".btn-buy-now");

    if (addBtn) {
      const id = addBtn.dataset.productId ?? "0";
      const title = await cartService.addItem(id);
      if (title) {
        alert(`Đã thêm "${title}" vào giỏ hàng!`);
        updateCartBadge();
      }
    }

    if (buyBtn) {
      const id = buyBtn.dataset.productId ?? "0";
      const title = await cartService.addItem(id);
      if (title) {
        updateCartBadge();
        window.location.href = "thanhtoan.html";
      }
    }
  });
}

/**
 * Khởi tạo Navbar dựa trên trạng thái đăng nhập.
 */
export function initNavbar(): void {
    const userService = UserService.getInstance();
    const navbarView = new NavbarView();
    
    // Lấy trạng thái đăng nhập của 'user'
    const currentUser = userService.getLoginState('user');

    const accountContainer = document.querySelector('.header-top-right');
    if (accountContainer) {
        accountContainer.innerHTML = navbarView.renderUserAccount(currentUser);
    }

    const navListContainer = document.querySelector('.nav-list');
    if (navListContainer) {
        navListContainer.innerHTML = navbarView.renderNavList();
    }

    // Xử lý nút đăng xuất
    const logoutBtn = document.getElementById('logout-link');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm("Bạn có chắc muốn đăng xuất?")) {
                /** * SỬA LỖI ĐĂNG XUẤT CHÙM:
                 * Truyền tham số 'user' để chỉ xóa session của người dùng, 
                 * giữ nguyên session 'admin_account' nếu có.
                 */
                userService.clearLoginState('user'); 
                window.location.href = 'index.html';
            }
        });
    }
}