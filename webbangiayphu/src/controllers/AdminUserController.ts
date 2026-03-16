// src/controllers/AdminUserController.ts
import { AdminUserService } from "../services/AdminUserService.js";
import type { UserRole } from "../models/User.js";

export class AdminUserController {
    private userService = AdminUserService.getInstance();

    async init() {
        const path = window.location.pathname;
        if (path.includes("admin-user-form.html")) {
            await this.initForm();
        } else if (path.includes("admin-user.html")) {
            await this.renderList();
        }
    }

    private async renderList() {
        try {
            const users = await this.userService.getAllUsers();
            const tbody = document.getElementById('user-list-body');
            
            // Kiểm tra an toàn: Nếu API trả về lỗi 401, users sẽ không phải mảng
            if (!tbody || !Array.isArray(users)) {
                console.error("API không trả về danh sách user (Có thể do lỗi 401):", users);
                return;
            }
    
            tbody.innerHTML = users.map((user: any) => {
                // Ép kiểu (user as any) để lấy _id mà không bị lỗi đỏ
                const u = user as any;
                const userId = u._id || u.id; 
                
                return `
                    <tr>
                        <td>#${userId ? userId.toString().substring(0, 5) : 'N/A'}</td>
                        <td><b>${u.full_name || u.name || 'Chưa đặt tên'}</b></td>
                        <td>${u.email}</td>
                        <td>${u.phone || 'N/A'}</td>
                        <td>
                             <span class="badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}">
                                ${u.role ? u.role.toUpperCase() : 'USER'}
                            </span>
                        </td>
                        <td class="text-center">
                            <a href="admin-user-form.html?id=${userId}" class="btn btn-sm btn-warning">Sửa</a>
                            <button class="btn btn-sm btn-danger btn-delete" data-id="${userId}">Xóa</button>
                        </td>
                    </tr>
                `;
            }).join('');
            this.addDeleteListeners();
        } catch (err) {
            console.error("Lỗi render:", err);
        }
    }

    private async initForm() {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id"); 
        const form = document.getElementById("user-form") as HTMLFormElement;
        
        if (id && form) {
            try {
                const u = await this.userService.getUserById(id);
                if (u) {
                    // Ép kiểu để lấy full_name từ MongoDB
                    const userData = u as any; 
                    this.setVal("user-name", userData.full_name || ""); 
                    this.setVal("user-email", u.email || "");
                    this.setVal("user-role", u.role || "user");
                    
                    document.getElementById("form-title")!.innerText = "Cập nhật tài khoản: " + (userData.full_name || "");
                }
            } catch (error) {
                console.error("Không thể lấy thông tin user:", error);
            }
        }
    
        form?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const userData: any = {
                name: this.getVal("user-name"), // Gửi là 'name' để Backend nhận diện
                email: this.getVal("user-email"),
                role: this.getVal("user-role")
            };
    
            const password = this.getVal("user-password");
            if (password) userData.password = password; // Chỉ gửi mật khẩu nếu có nhập mới
    
            try {
                await this.userService.saveUser(userData, id || undefined);
                alert("Lưu thông tin thành công!");
                window.location.href = "admin-user.html";
            } catch (err) {
                alert("Lỗi: Không có quyền hoặc Token hết hạn!");
            }
        });
    }

    private addDeleteListeners() {
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = (e.currentTarget as HTMLElement).dataset.id;
                if (id && confirm("Xóa tài khoản này?")) {
                    await this.userService.removeUser(id);
                    this.renderList();
                }
            });
        });
    }

    private getVal(id: string): string {
        const el = document.getElementById(id) as HTMLInputElement;
        return el ? el.value.trim() : "";
    }

    private setVal(id: string, val: string) {
        const el = document.getElementById(id) as HTMLInputElement;
        if (el) el.value = val;
    }
}