import type { CartItem } from "../models/Cart.js";
/**
 * 1. Render dòng sản phẩm trong trang Giỏ hàng (cart.html)
 */
export declare function renderCartItemRow(item: CartItem): string;
/** * Render toàn bộ danh sách sản phẩm trong giỏ hàng
 */
export declare function renderCartItemList(items: CartItem[]): string;
/**
 * 2. Render item trong trang Thanh toán (thanhtoan.html)
 */
export declare function renderCheckoutItem(item: CartItem): string;
/** * 3. Render item trong bảng thông báo thành công (trang order-success.html).
 */
export declare function renderOrderSuccessItem(item: any): string;
//# sourceMappingURL=CartItemView.d.ts.map