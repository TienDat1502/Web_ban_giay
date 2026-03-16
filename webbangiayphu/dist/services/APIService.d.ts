export declare class ApiService {
    protected baseUrl: string;
    protected getHeaders(): {
        "Content-Type": string;
        Authorization: string;
    };
    /**
     * Phương thức GET: Lấy dữ liệu từ Server
     * Dùng cho: Xem danh sách sản phẩm, chi tiết sản phẩm, lấy thông tin đơn hàng/user.
     */
    protected get<T>(endpoint: string): Promise<T>;
    /**
     * Phương thức POST: Gửi dữ liệu mới lên Server
     * Dùng cho: Đăng ký, Đặt hàng, Thêm sản phẩm mới (Admin).
     */
    post<T>(endpoint: string, data: any): Promise<T>;
    /**
     * Phương thức PATCH: Cập nhật một phần dữ liệu
     * Dùng cho: Cập nhật trạng thái đơn hàng (Admin), cập nhật số lượng trong giỏ.
     */
    patch<T>(endpoint: string, data: any): Promise<T>;
    /**
     * Phương thức PUT: Cập nhật thay thế toàn bộ dữ liệu
     * Dùng cho: Chỉnh sửa thông tin sản phẩm (Admin), sửa thông tin cá nhân.
     */
    put<T>(endpoint: string, data: any): Promise<T>;
    /**
     * Phương thức DELETE: Xóa dữ liệu
     * Dùng cho: Xóa sản phẩm (Admin), xóa tài khoản.
     */
    delete(endpoint: string): Promise<void>;
}
//# sourceMappingURL=APIService.d.ts.map