// src/services/AdminUserService.ts
import { ApiService } from "./APIService.js";
import { User } from "../models/User.js";
export class AdminUserService extends ApiService {
    /** Singleton Pattern để dùng chung một Service duy nhất */
    static getInstance() {
        if (!AdminUserService.instance) {
            AdminUserService.instance = new AdminUserService();
        }
        return AdminUserService.instance;
    }
    /** Lấy danh sách tất cả người dùng */
    async getAllUsers() {
        return await this.get('/Users');
    }
    /** Lấy thông tin chi tiết một người dùng theo ID */
    async getUserById(id) {
        return await this.get(`/Users/${id}`);
    }
    /** * Lưu thông tin người dùng (Thêm mới hoặc Cập nhật)
     * Sử dụng PATCH để cập nhật từng phần dữ liệu tránh ghi đè mất mật khẩu
     */
    async saveUser(user, id) {
        if (id) {
            // Dùng PUT hoặc PATCH khớp với Backend Route
            return await this.put(`/Users/${id}`, user);
        }
        // Admin thêm mới dùng route đăng ký
        return await this.post('/Users/register', user);
    }
    // Thêm hàm xóa vì Route Backend chưa hoàn thiện phần này
    async removeUser(id) {
        await this.delete(`/Users/${id}`);
    }
}
//# sourceMappingURL=AdminUserService.js.map