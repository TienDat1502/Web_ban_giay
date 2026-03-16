import { ApiService } from "./APIService.js";
import { User } from "../models/User.js";
export declare class UserService extends ApiService {
    private static instance;
    /** Singleton Pattern để dùng chung một Service duy nhất */
    static getInstance(): UserService;
    /** * Cập nhật thông tin user (SĐT, Địa chỉ)
     * Gọi API: PUT /users/:id
     */
    updateUser(id: string, data: {
        phone?: string;
        address?: string;
        name?: string;
    }): Promise<void>;
    /** * Đăng ký tài khoản mới
     * Gọi API: POST /Users/register
     */
    create(user: User): Promise<any>;
    /** * Kiểm tra email đã tồn tại chưa
     */
    checkeEmailValid(email: string): Promise<boolean>;
    /** * Xác thực đăng nhập
     * Gọi API: POST /Users/login
     */
    login(email: string, pass: string): Promise<User | false>;
    /** * Lưu trạng thái đăng nhập
     * Đã đổi tên hàm từ saveLoginSate -> saveLoginState
     */
    saveLoginState(user: User): void;
    /** * Đăng xuất: Xóa User và Xóa luôn Token
     */
    clearLoginState(role?: 'admin' | 'user'): void;
    /** * Lấy thông tin user hiện tại
     */
    getLoginState(role?: 'admin' | 'user'): User | false;
}
//# sourceMappingURL=UserService.d.ts.map