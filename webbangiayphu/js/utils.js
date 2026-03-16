// utils.js
const Utils = {
    // Định dạng tiền tệ VND
    formatMoney: (amount) => {
        if (typeof amount === 'string') amount = parseInt(amount.replace(/\D/g, ''));
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    },

    // Lấy giỏ hàng từ LocalStorage
    getCart: () => {
        return JSON.parse(localStorage.getItem('cart')) || [];
    },

    // Lưu giỏ hàng vào LocalStorage
    saveCart: (cart) => {
        localStorage.setItem('cart', JSON.stringify(cart));
        Utils.updateCartBadge();
    },

    // Cập nhật số lượng hiển thị trên icon giỏ hàng
    updateCartBadge: () => {
        const cart = Utils.getCart();
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelectorAll('.cart-count').forEach(badge => {
            badge.textContent = total;
        });
    }
};

// Khởi chạy khi load trang
document.addEventListener('DOMContentLoaded', Utils.updateCartBadge);