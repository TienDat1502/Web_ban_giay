// src/controllers/RegisterController.ts
import { User } from "../models/User.js";
import { UserService } from "../services/UserService.js";
export class RegisterController {
    constructor() {
        this.userService = UserService.getInstance();
    }
    init() {
        this.attachEvent();
    }
    attachEvent() {
        const registerForm = document.querySelector('#register-form');
        registerForm === null || registerForm === void 0 ? void 0 : registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            // Thu thập dữ liệu từ register.html
            const name = document.querySelector('#fullname').value;
            const email = document.querySelector('#email').value;
            const password = document.querySelector('#password').value;
            try {
                // Kiểm tra email đã tồn tại chưa
                const isEmailValid = await this.userService.checkeEmailValid(email);
                if (!isEmailValid) {
                    alert("Email này đã được sử dụng, vui lòng chọn email khác!");
                    return;
                }
                // Tạo đối tượng User mới và gửi lên server
                const newUser = new User(undefined, email, password, name, "user");
                await this.userService.create(newUser);
                alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
                window.location.href = "login.html";
            }
            catch (error) {
                console.error("Lỗi đăng ký:", error);
                alert("Có lỗi xảy ra khi tạo tài khoản.");
            }
        });
    }
}
//# sourceMappingURL=RegisterController.js.map