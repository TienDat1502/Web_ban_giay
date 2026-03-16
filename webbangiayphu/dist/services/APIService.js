// src/services/APIService.ts
export class ApiService {
    constructor() {
        // Địa chỉ của Server Node.js
        this.baseUrl = `http://localhost:3000`;
    }
    getHeaders() {
        // Kiểm tra xem đường dẫn hiện tại có chữ "admin" không?
        const isAdminPage = window.location.pathname.includes("admin");
        // Nếu đang ở trang admin -> Lấy chìa khóa Admin, ngược lại lấy chìa khóa User
        const tokenKey = isAdminPage ? "admin_token" : "user_token";
        const token = localStorage.getItem(tokenKey);
        return {
            "Content-Type": "application/json",
            "Authorization": token ? `Bearer ${token}` : ""
        };
    }
    /**
     * Phương thức GET: Lấy dữ liệu từ Server
     * Dùng cho: Xem danh sách sản phẩm, chi tiết sản phẩm, lấy thông tin đơn hàng/user.
     */
    async get(endpoint) {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: "GET",
            headers: this.getHeaders(),
        });
        if (!response.ok) {
            throw new Error(`API GET Error: ${response.status} ${response.statusText}`);
        }
        return response.json();
    }
    /**
     * Phương thức POST: Gửi dữ liệu mới lên Server
     * Dùng cho: Đăng ký, Đặt hàng, Thêm sản phẩm mới (Admin).
     */
    async post(endpoint, data) {
        const res = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(data)
        });
        if (!res.ok)
            throw new Error('Lỗi khi gửi dữ liệu lên máy chủ');
        return await res.json();
    }
    /**
     * Phương thức PATCH: Cập nhật một phần dữ liệu
     * Dùng cho: Cập nhật trạng thái đơn hàng (Admin), cập nhật số lượng trong giỏ.
     */
    async patch(endpoint, data) {
        const res = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'PATCH', // Bắt buộc phải có để Server hiểu là cập nhật
            headers: this.getHeaders(),
            body: JSON.stringify(data) // Gửi dữ liệu trạng thái mới lên
        });
        if (!res.ok)
            throw new Error('Lỗi khi cập nhật dữ liệu (PATCH)');
        return await res.json();
    }
    /**
     * Phương thức PUT: Cập nhật thay thế toàn bộ dữ liệu
     * Dùng cho: Chỉnh sửa thông tin sản phẩm (Admin), sửa thông tin cá nhân.
     */
    async put(endpoint, data) {
        const res = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(data)
        });
        if (!res.ok)
            throw new Error('Lỗi khi cập nhật dữ liệu (PUT)');
        return await res.json();
    }
    /**
     * Phương thức DELETE: Xóa dữ liệu
     * Dùng cho: Xóa sản phẩm (Admin), xóa tài khoản.
     */
    async delete(endpoint) {
        const res = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'DELETE'
        });
        if (!res.ok)
            throw new Error('Lỗi khi yêu cầu xóa dữ liệu');
    }
}
//# sourceMappingURL=APIService.js.map