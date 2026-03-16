// src/controllers/LoginController.ts
import { User } from "../models/User.js";
import { UserService } from "../services/UserService.js";
export class LoginController {
    constructor() {
        this.userService = UserService.getInstance();
    }
    init() {
        this.attachEvent();
    }
    attachEvent() {
        const loginForm = document.querySelector('#login-form');
        loginForm === null || loginForm === void 0 ? void 0 : loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            // Lấy giá trị từ các input trong login.html
            const email = document.querySelector('#email').value;
            const password = document.querySelector('#password').value;
            try {
                // Gọi hàm login từ UserService
                const user = await this.userService.login(email, password);
                if (user) {
                    alert("Đăng nhập thành công!");
                    // Lưu trạng thái đăng nhập vào localStorage
                    this.userService.saveLoginState(user);
                    // Phân quyền điều hướng
                    if (user.role === "admin") {
                        window.location.href = "admin.html";
                    }
                    else {
                        window.location.href = "index.html";
                    }
                }
                else {
                    alert("Email hoặc mật khẩu không chính xác!");
                }
            }
            catch (error) {
                console.error("Lỗi đăng nhập:", error);
                alert("Có lỗi xảy ra trong quá trình đăng nhập.");
            }
        });
    }
}
//# sourceMappingURL=LoginController.js.map