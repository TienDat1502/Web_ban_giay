// src/controllers/RegisterController.ts
import { User } from "../models/User.js";
import { UserService } from "../services/UserService.js";
import type { IController } from "./IController.js";

export class RegisterController implements IController {
    private userService = UserService.getInstance();

    init(): void {
        this.attachEvent();
    }

    private attachEvent(): void {
        const registerForm = document.querySelector('#register-form');
        
        registerForm?.addEventListener('submit', async (e: Event) => {
            e.preventDefault();
            
            // Thu thập dữ liệu từ register.html
            const name = (document.querySelector('#fullname') as HTMLInputElement).value;
            const email = (document.querySelector('#email') as HTMLInputElement).value;
            const password = (document.querySelector('#password') as HTMLInputElement).value;
            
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
                
            } catch (error) {
                console.error("Lỗi đăng ký:", error);
                alert("Có lỗi xảy ra khi tạo tài khoản.");
            }
        });
    }
}