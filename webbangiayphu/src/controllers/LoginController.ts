// src/controllers/LoginController.ts
import { User } from "../models/User.js";
import { UserService } from "../services/UserService.js";
import type { IController } from "./IController.js";

export class LoginController implements IController {
    private userService = UserService.getInstance();

    init(): void {
        this.attachEvent();
    }

    private attachEvent(): void {
        const loginForm = document.querySelector('#login-form');
        
        loginForm?.addEventListener('submit', async (e: Event) => {
            e.preventDefault();
            
            // Lấy giá trị từ các input trong login.html
            const email = (document.querySelector('#email') as HTMLInputElement).value;
            const password = (document.querySelector('#password') as HTMLInputElement).value;
            
            try {
                // Gọi hàm login từ UserService
                const user: User | false = await this.userService.login(email, password);
                
                if (user) {
                    alert("Đăng nhập thành công!");
                    
                    // Lưu trạng thái đăng nhập vào localStorage
                    this.userService.saveLoginState(user);
                    
                    // Phân quyền điều hướng
                    if (user.role === "admin") {
                        window.location.href = "admin.html";
                    } else {
                        window.location.href = "index.html";
                    }
                } else {
                    alert("Email hoặc mật khẩu không chính xác!");
                }
            } catch (error) {
                console.error("Lỗi đăng nhập:", error);
                alert("Có lỗi xảy ra trong quá trình đăng nhập.");
            }
        });
    }
}