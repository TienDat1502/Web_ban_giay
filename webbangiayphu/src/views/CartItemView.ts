// src/views/CartItemView.ts

import type { CartItem }    from "../models/Cart.js";
import { formatMoney }     from "../utils/formatMoney.js";

/**
 * Hàm hỗ trợ: Xử lý đường dẫn ảnh từ Backend
 * - Nếu là ảnh online (http...): Giữ nguyên
 * - Nếu là ảnh nội bộ (uploads/...): Thêm domain localhost:3000
 */
function getFullImageUrl(imagePath: string): string {
  if (!imagePath || imagePath === "no image") return "image/logo1.png"; // Ảnh mặc định
  if (imagePath.startsWith("http")) return imagePath; // Đã là link đầy đủ
  
  // URL Server Backend
  const baseUrl = "http://localhost:3000";
  
  // Xóa chữ 'public/' thừa nếu backend trả về (ví dụ: public/uploads/anh1.jpg)
  // Xóa dấu '/' ở đầu nếu có để tránh thành http://localhost:3000//images...
  const cleanPath = imagePath.replace(/^public\//, "").replace(/^\//, "");
  
  // [Tùy chọn] Nếu đường dẫn chỉ là tên file (vd: "giay1.jpg") mà không có thư mục
  // Bạn có thể mở comment dòng dưới nếu tất cả ảnh đều nằm trong folder 'images'
  // if (!cleanPath.includes("/")) return `${baseUrl}/images/${cleanPath}`;

  return `${baseUrl}/${cleanPath}`;
}

/**
 * 1. Render dòng sản phẩm trong trang Giỏ hàng (cart.html)
 */
export function renderCartItemRow(item: CartItem): string {
  // Gọi hàm xử lý ảnh
  const finalImageUrl = getFullImageUrl(item.image);

  return `
    <div class="cart-item">
      <div class="col-product">
        <img src="${finalImageUrl}" class="item-img" onerror="this.src='image/logo1.png'">
        <div class="item-info">
          <div style="font-weight: bold; margin-bottom: 5px;">${item.name}</div>
          <div style="font-size: 12px; color: #777;">Size: ${item.size}</div>
        </div>
      </div>

      <div class="col-price">${formatMoney(item.price)}</div>

      <div class="col-quantity">
        <div class="quantity-control">
          <button data-cart-action="minus" data-cart-id="${item.id}" data-cart-size="${item.size}">-</button>
          <input type="number" value="${item.quantity}" readonly>
          <button data-cart-action="plus"  data-cart-id="${item.id}" data-cart-size="${item.size}">+</button>
        </div>
      </div>

      <div class="col-total">${formatMoney(item.price * item.quantity)}</div>

      <div class="col-action">
        <button data-cart-action="remove" 
                data-cart-id="${item.id}"
                data-cart-size="${item.size}"
                style="border:none; background:none; cursor:pointer; color:#999;">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>
  `;
}

/** * Render toàn bộ danh sách sản phẩm trong giỏ hàng 
 */
export function renderCartItemList(items: CartItem[]): string {
  return items.map(renderCartItemRow).join("");
}

/**
 * 2. Render item trong trang Thanh toán (thanhtoan.html)
 */
export function renderCheckoutItem(item: CartItem): string {
  // SỬA LỖI: Áp dụng getFullImageUrl cho cả trang thanh toán
  const finalImageUrl = getFullImageUrl(item.image);

  return `
    <div class="cart-item" style="display:flex; gap:10px; margin-bottom:15px; align-items:center; position:relative;">
      <img src="${finalImageUrl}" style="width:60px; height:60px; object-fit:cover; border-radius:4px;" onerror="this.src='image/logo1.png'">
      <div style="flex:1;">
        <div style="font-weight:bold; font-size:14px;">${item.name}</div>
        <div style="font-size:12px; color:#666;">Size: ${item.size} | Số lượng: ${item.quantity}</div>
      </div>
      <div style="font-weight:bold; color:#e74c3c; margin-right: 25px;">
        ${formatMoney(item.price * item.quantity)}
      </div>
      
      <button data-cart-action="remove" 
              data-cart-id="${item.id}" 
              data-cart-size="${item.size}" 
              style="position:absolute; right:0; border:none; background:none; cursor:pointer; color:#999; font-size:16px;">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
}

/** * 3. Render item trong bảng thông báo thành công (trang order-success.html).
 */
export function renderOrderSuccessItem(item: any): string {
  // SỬA LỖI: Áp dụng xử lý ảnh
  const finalImageUrl = getFullImageUrl(item.image);
  
  return `
    <div class="order-item-row" style="display: flex; align-items: center; gap: 15px; padding: 10px 0; border-bottom: 1px solid #eee;">
      <img src="${finalImageUrl}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;" onerror="this.src='image/logo1.png'">
      <div style="flex: 1;">
        <div style="font-weight: 600;">${item.name || 'Sản phẩm'}</div>
        <div style="font-size: 0.85rem; color: #666;">Size: ${item.size || 'N/A'} | SL: ${item.quantity || 0}</div>
      </div>
      <div style="font-weight: 600;">${formatMoney((item.price || 0) * (item.quantity || 0))}</div>
    </div>
  `;
}