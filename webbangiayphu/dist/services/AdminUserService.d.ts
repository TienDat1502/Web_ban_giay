import { ApiService } from "./APIService.js";
import { User } from "../models/User.js";
export declare class AdminUserService extends ApiService {
    private static instance;
    /** Singleton Pattern để dùng chung một Service duy nhất */
    static getInstance(): AdminUserService;
    /** Lấy danh sách tất cả người dùng */
    getAllUsers(): Promise<User[]>;
    /** Lấy thông tin chi tiết một người dùng theo ID */
    getUserById(id: string): Promise<User>;
    /** * Lưu thông tin người dùng (Thêm mới hoặc Cập nhật)
     * Sử dụng PATCH để cập nhật từng phần dữ liệu tránh ghi đè mất mật khẩu
     */
    saveUser(user: any, id?: string): Promise<any>;
    removeUser(id: string): Promise<void>;
}
//# sourceMappingURL=AdminUserService.d.ts.map