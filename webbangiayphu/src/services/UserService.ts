// src/services/UserService.ts
import { ApiService } from "./APIService.js";
import { User } from "../models/User.js";

export class UserService extends ApiService {
    private static instance: UserService;

    /** Singleton Pattern để dùng chung một Service duy nhất */
    static getInstance(): UserService {
        if (!UserService.instance) {
            UserService.instance = new UserService();
        }
        return UserService.instance;
    }

    /** * Cập nhật thông tin user (SĐT, Địa chỉ)
     * Gọi API: PUT /users/:id
     */
    public async updateUser(id: string, data: { phone?: string, address?: string, name?: string }): Promise<void> {
        try {
            const res = await fetch(`http://localhost:3000/users/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                // Nếu server update thành công, cập nhật luôn LocalStorage để lần sau vào không bị mất
                // (Đã sửa lỗi logic gọi hàm getLoginState)
                const currentUser = this.getLoginState('user');
                
                if (currentUser && typeof currentUser !== 'boolean') {
                    // Gộp thông tin cũ và mới
                    const updatedUser = { ...currentUser, ...data };
                    
                    // Tạo lại đối tượng User chuẩn để lưu
                    const userToSave = new User(
                        updatedUser.id,
                        updatedUser.email || "",
                        "",
                        updatedUser.name,
                        updatedUser.role,
                        updatedUser._id,
                        updatedUser.phone,
                        updatedUser.address
                    );

                    // SỬA LỖI CHÍNH TẢ: saveLoginSate -> saveLoginState
                    this.saveLoginState(userToSave);
                }
            }
        } catch (error) {
            console.error("Lỗi cập nhật user:", error);
        }
    }

    /** * Đăng ký tài khoản mới 
     * Gọi API: POST /Users/register
     */
    async create(user: User): Promise<any> {
        const payload = {
            name: user.name, 
            email: user.email,
            password: user.password,
            role: "user"
        };
        return await this.post('/Users/register', payload);
    }

    /** * Kiểm tra email đã tồn tại chưa 
     */
    async checkeEmailValid(email: string): Promise<boolean> {
        return true; 
    }

    /** * Xác thực đăng nhập 
     * Gọi API: POST /Users/login
     */
    async login(email: string, pass: string): Promise<User | false> {
        try {
            const res: any = await this.post('/Users/login', { email, password: pass });
            
            if (res.access_token) {
                const userData = res.user;
                
                // Lưu token
                const tokenKey = (userData.role === 'admin') ? "admin_token" : "user_token";
                localStorage.setItem(tokenKey, res.access_token);
    
                // Tạo đối tượng User đầy đủ (bao gồm cả phone, address nếu có)
                const loggedInUser = new User(
                    userData.id || userData._id, 
                    userData.email, 
                    "", 
                    userData.full_name || userData.name, 
                    userData.role,
                    userData._id,           // _id
                    userData.phone || "",   // phone
                    userData.address || ""  // address
                );
    
                // SỬA LỖI CHÍNH TẢ Ở ĐÂY
                this.saveLoginState(loggedInUser);
                return loggedInUser;
            }
            return false;
        } catch (e) {
            console.error("Login failed:", e);
            return false;
        }
    }

    /** * Lưu trạng thái đăng nhập
     * Đã đổi tên hàm từ saveLoginSate -> saveLoginState
     */
    saveLoginState(user: User): void {
        const key = (user.role === 'admin') ? 'admin_account' : 'user_account';
        localStorage.setItem(key, JSON.stringify(user));

        // Nếu là user thường, lưu thêm vào key "user" cho tiện truy xuất ở frontend cũ
        if (user.role !== 'admin') {
            localStorage.setItem("user", JSON.stringify(user));
        }
    }

    /** * Đăng xuất: Xóa User và Xóa luôn Token
     */
    clearLoginState(role: 'admin' | 'user' = 'user'): void {
        if (role === 'admin') {
            localStorage.removeItem("admin_account");
            localStorage.removeItem("admin_token");
        } else {
            localStorage.removeItem("user");
            localStorage.removeItem("user_account");
            localStorage.removeItem("user_token");
        }
    }

    /** * Lấy thông tin user hiện tại 
     */
    getLoginState(role: 'admin' | 'user' = 'user'): User | false {
        const key = (role === 'admin') ? 'admin_account' : 'user_account';
        const userString = localStorage.getItem(key);

        if (userString) {
            try {
                const user = JSON.parse(userString);
                if (role === 'admin' && user.role !== 'admin') return false;

                // Trả về đối tượng User đầy đủ
                return new User(
                    user.id || user._id, 
                    user.email || "", 
                    "", 
                    user.name || user.full_name, 
                    user.role,
                    user._id,
                    user.phone || "",   // Lấy lại phone từ storage
                    user.address || ""  // Lấy lại address từ storage
                );
            } catch {
                return false;
            }
        }
        return false;
    }
}