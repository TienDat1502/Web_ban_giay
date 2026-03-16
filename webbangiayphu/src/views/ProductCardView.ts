// src/views/ProductCardView.ts
import type { Product } from "../models/Product.js";
import { formatMoney } from "../utils/formatMoney.js"; 

export function renderProductCard(product: Product): string {
  // 1. Lấy dữ liệu an toàn
  const productId   = product._id || product.id;
  const productName = product.name || (product as any).title || "Sản phẩm";
  
  // 2. XỬ LÝ ĐƯỜNG DẪN ẢNH
  let rawPath = product.image || (product as any).img || "";
  if (rawPath === "no image") rawPath = "";

  const baseUrl = "http://localhost:3000";
  let finalImageUrl = "image/logo1.png"; // Ảnh mặc định

  if (rawPath) {
      if (rawPath.startsWith("http")) {
          finalImageUrl = rawPath;
      } else {
          // Xử lý đường dẫn tương đối từ backend
          const cleanPath = rawPath.replace(/^public\//, ""); 
          finalImageUrl = `${baseUrl}/${cleanPath}`;
      }
  }

  // 3. Xử lý các nhãn
  const badgeHtml = product.badge ? `<span class="product-badge">${product.badge}</span>` : "";
  const oldPriceHtml = product.oldPrice ? `<span class="old-price">${formatMoney(product.oldPrice)}</span>` : "";

  // 4. Trả về HTML
  return `
    <div class="product-card">
      <a href="chitietsp.html?id=${productId}" class="product-link">
        <div class="product-image">
           <img src="${finalImageUrl}" 
                alt="${productName}" 
                loading="lazy"
                onerror="this.onerror=null; this.src='image/logo1.png';">
           ${badgeHtml}
        </div>
        <div class="product-info-text">
          <h3 class="product-title">${productName}</h3>
          <div class="product-price">
            <span class="current-price">${formatMoney(product.price)}</span>
            ${oldPriceHtml}
          </div>
        </div>
      </a>
      
      <div class="product-card-actions">
        <button class="btn-add-cart" data-product-id="${productId}" title="Thêm vào giỏ">
          <i class="fas fa-cart-plus"></i>
        </button>
        <button class="btn-buy-now" data-product-id="${productId}">
          MUA NGAY
        </button>
      </div>
    </div>
  `;
}

export function renderProductList(products: Product[]): string {
  if (!products || products.length === 0) {
    return `<p class="text-center w-100" style="padding: 20px; color: #666;">Không tìm thấy sản phẩm nào.</p>`;
  }
  return products.map(renderProductCard).join("");
}