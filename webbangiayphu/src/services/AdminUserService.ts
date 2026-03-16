// src/services/AdminUserService.ts
import { ApiService } from "./APIService.js";
import { User } from "../models/User.js";

export class AdminUserService extends ApiService {
    private static instance: AdminUserService;

    /** Singleton Pattern để dùng chung một Service duy nhất */
    static getInstance(): AdminUserService {
        if (!AdminUserService.instance) {
            AdminUserService.instance = new AdminUserService();
        }
        return AdminUserService.instance;
    }

    /** Lấy danh sách tất cả người dùng */
    async getAllUsers(): Promise<User[]> {
        return await this.get<User[]>('/Users');
    }

    /** Lấy thông tin chi tiết một người dùng theo ID */
    async getUserById(id: string): Promise<User> {
        return await this.get<User>(`/Users/${id}`);
    }

    /** * Lưu thông tin người dùng (Thêm mới hoặc Cập nhật)
     * Sử dụng PATCH để cập nhật từng phần dữ liệu tránh ghi đè mất mật khẩu
     */
    async saveUser(user: any, id?: string): Promise<any> {
        if (id) {
            // Dùng PUT hoặc PATCH khớp với Backend Route
            return await this.put<any>(`/Users/${id}`, user);
        }
        // Admin thêm mới dùng route đăng ký
        return await this.post<any>('/Users/register', user);
    }
    
    // Thêm hàm xóa vì Route Backend chưa hoàn thiện phần này
    async removeUser(id: string): Promise<void> {
        await this.delete(`/Users/${id}`);
    }
}