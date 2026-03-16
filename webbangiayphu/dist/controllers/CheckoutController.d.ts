import type { IController } from "./IController.js";
export declare class CheckoutController implements IController {
    private cartService;
    private orderService;
    private userService;
    init(): Promise<void>;
    /**
     * Hiển thị danh sách sản phẩm và tổng tiền trong giỏ hàng
     */
    private renderOrderSummary;
    /**
     * Tự động điền thông tin vào form nếu user đã đăng nhập
     */
    private prefillUserInfo;
    /**
     * Gắn sự kiện cho form Đặt hàng
     */
    private attachOrderEvent;
}
//# sourceMappingURL=CheckoutController.d.ts.map