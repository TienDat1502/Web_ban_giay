// src/views/AdminProductView.ts
import type { Product } from "../models/Product.js";

export class AdminProductView {
  renderProductList(products: Product[]): string {
    const baseUrl = "http://localhost:3000"; // URL Server Node.js
    
    return products.map((p, index) => {
      // Xử lý đường dẫn ảnh từ MongoDB (image: "images/nike6.jpg")
      const rawPath = p.image || (p as any).img || "";
      const cleanPath = rawPath.replace(/^public\//, "");
      const finalImageUrl =cleanPath ? `${baseUrl}/${cleanPath}` : `${baseUrl}/images/default.jpg`;

      const brandNames: Record<string, string> = {
        "6980b8dbeb281bfd3bba3ac1": "Nike",
        "6980b8e7eb281bfd3bba3ac3": "Adidas",
        "6980b8efeb281bfd3bba3ac5": "Mizuno",
        "nike": "Nike",
        "adidas": "Adidas"
      };
      
      const displayBrand = brandNames[p.brand_id] || brandNames[p.brand] || p.brand || "N/A";

      return `
        <tr>
          <td>${index + 1}</td>
          <td>
            <div style="display: flex; align-items: center; gap: 10px;">
              <img 
                src="${finalImageUrl}" 
                alt="${p.name}" 
                style="width: 50px; height: 50px; object-fit: contain; border-radius: 4px;"
                onerror="this.src='image/logo1.png'"
              />
              <span>${p.name || "Sản phẩm không tên"}</span>
            </div>
          </td>
          <td class="text-end">${Number(p.price).toLocaleString()}đ</td>
          <td><span class="badge bg-light text-dark">${p.brand || "N/A"}</span></td>
          <td>
            <a href="admin-product-form.html?id=${p._id || p.id}" class="btn btn-sm btn-warning">Sửa</a>
            <button class="btn btn-sm btn-danger btn-delete" data-id="${p._id || p.id}">Xóa</button>
          </td>
        </tr>
      `;
    }).join('');
  }
}