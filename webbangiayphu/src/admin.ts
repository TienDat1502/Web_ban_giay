// src/admin.ts
import { AdminDashboardController } from "./controllers/AdminDashboardController.js";
import { AdminProductController }   from "./controllers/AdminProductController.js";
import { UserService }              from "./services/UserService.js";
import { initNavbar }               from "./controllers/SharedController.js";
import { AdminOrderController } from "./controllers/AdminOrderController.js";
import { AdminUserController } from "./controllers/AdminUserController.js";

async function bootstrapAdmin() {
    // 1. Khởi tạo Navbar và đồng bộ trạng thái đăng nhập
    initNavbar(); 

    // 2. Kiểm tra quyền truy cập nghiêm ngặt
    const userService = UserService.getInstance();
    const currentUser = userService.getLoginState('admin');

    // Kiểm tra xem có user không và role có phải là 'admin' không
    if (!currentUser || currentUser.role !== 'admin') {
        alert("Bạn không có quyền truy cập khu vực này!");
        window.location.href = "index.html"; 
        return;
    }

    const path = window.location.pathname;
    let controller: any = null;

    const logoutBtn = document.getElementById('admin-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm("Bạn có chắc chắn muốn đăng xuất khỏi quyền quản trị?")) {
                // CHỈ xóa 'admin_account', không chạm vào 'user_account'
                userService.clearLoginState('admin'); 
                
                // Chuyển hướng về trang login của admin hoặc trang chủ
                window.location.href = "login.html"; 
            }
        });
    }
    // 3. Router logic: Khởi tạo Controller theo trang
    if (path.includes("admin.html")) {
        controller = new AdminDashboardController();
    } else if (path.includes("admin-product.html") || path.includes("admin-product-form.html")) {
        controller = new AdminProductController();
    }else if (path.includes("admin-order.html") || path.includes("admin-order-detail.html")) {
        controller = new AdminOrderController();
    }else if (path.includes("admin-user.html") || path.includes("admin-user-form.html")) {
    controller = new AdminUserController();
}

    // 4. Chạy Controller
    if (controller) {
        await controller.init();
    }
}

document.addEventListener("DOMContentLoaded", bootstrapAdmin);