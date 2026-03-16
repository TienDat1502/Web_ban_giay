// src/controllers/AdminProductController.ts
import { AdminService } from "../services/AdminService.js";
import { AdminProductView } from "../views/AdminProductView.js";

export class AdminProductController {
  private view = new AdminProductView();
  private currentImagePath: string = ""; 

  async init() {
    const path = window.location.pathname;
    if (path.includes("admin-product-form.html")) {
      await this.initForm();
    } else {
      await this.render();
      this.addDeleteListeners();
    }
  }

  private async initForm() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const form = document.getElementById("product-form") as HTMLFormElement;
    if (!form) return;

    const imgInput = document.getElementById("prod-img-file") as HTMLInputElement;
    const imgPreview = document.getElementById("img-preview") as HTMLImageElement;
    const baseUrl = "http://localhost:3000";

    // --- 1. LẮNG NGHE SỰ KIỆN CHỌN ẢNH MỚI ---
    imgInput?.addEventListener("change", () => {
      if (imgInput.files && imgInput.files[0]) {
        const file = imgInput.files[0];
        // Giả lập đường dẫn lưu vào DB
        this.currentImagePath = `images/${file.name}`;
        imgPreview.src = URL.createObjectURL(file);
        imgPreview.classList.remove("d-none");
      }
    });

    // --- 2. ĐỔ DỮ LIỆU KHI SỬA ---
    if (id) {
      document.getElementById("form-title")!.innerText = "Cập nhật sản phẩm";
      const p = await AdminService.getProductById(id);
      
      if (p) {
        (document.getElementById("prod-title") as HTMLInputElement).value = p.name || "";
        (document.getElementById("prod-price") as HTMLInputElement).value = p.price || p.sale_price || 0;
        
        // Đổ dữ liệu vào Select dựa trên trường 'brand' và 'category' mới
        const brandSelect = document.getElementById("prod-brand") as HTMLSelectElement;
        if (brandSelect) {
            brandSelect.value = p.brand || ""; 
        }

        const catSelect = document.getElementById("prod-category") as HTMLSelectElement;
        if (catSelect) {
            catSelect.value = p.category || "";
        }
        
        (document.getElementById("prod-desc") as HTMLTextAreaElement).value = p.description || "";
        (document.getElementById("prod-color") as HTMLInputElement).value = p.color || "";

        this.currentImagePath = p.image || "";
        if (this.currentImagePath) {
          const cleanPath = this.currentImagePath.replace(/^public\//, "");
          imgPreview.src = this.currentImagePath.startsWith('http') 
            ? this.currentImagePath 
            : `${baseUrl}/${cleanPath}`;
          imgPreview.classList.remove("d-none");
        }
      }
    }

    // --- 3. XỬ LÝ LƯU SẢN PHẨM ---
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      // Lấy giá trị chuỗi (ví dụ: "nike", "fg") từ HTML đã sửa
      const brandValue = (document.getElementById("prod-brand") as HTMLSelectElement).value;
      const categoryValue = (document.getElementById("prod-category") as HTMLSelectElement).value;
    
      if (!brandValue || !categoryValue) {
        alert("Vui lòng chọn đầy đủ Thương hiệu và Loại mặt sân!");
        return;
      }
    
      const productData = {
        name: (document.getElementById("prod-title") as HTMLInputElement).value,
        price: Number((document.getElementById("prod-price") as HTMLInputElement).value),
        sale_price: Number((document.getElementById("prod-price") as HTMLInputElement).value),
        
        // Gửi đúng tên trường khớp với Model Backend
        brand: (document.getElementById("prod-brand") as HTMLSelectElement).value,
        category: (document.getElementById("prod-category") as HTMLSelectElement).value,
        
        description: (document.getElementById("prod-desc") as HTMLTextAreaElement).value,
        image: this.currentImagePath,
        color: (document.getElementById("prod-color") as HTMLInputElement).value || "N/A",
        status: id ? "updated" : "new"

    };
    
      try {
        if (id) {
          await AdminService.updateProduct(id, productData);
          alert("Cập nhật thành công!");
        } else {
          await AdminService.addProduct(productData);
          alert("Thêm sản phẩm mới thành công!");
        }
        window.location.href = "admin-product.html";
      } catch (err) {
        console.error("Lỗi chi tiết:", err);
        alert("Lỗi hệ thống (500): Kiểm tra lại mảng sizes hoặc tên sản phẩm trùng lặp!");
      }
    });
  }

  async render() {
    const products = await AdminService.getAllProducts();
    const container = document.querySelector('tbody');
    if (container) {
      container.innerHTML = this.view.renderProductList(products);
    }
  }

  private addDeleteListeners() {
    document.addEventListener('click', async (e) => {
      const target = e.target as HTMLElement;
      const deleteBtn = target.closest('.btn-delete') as HTMLElement;
      if (deleteBtn) {
        const id = deleteBtn.dataset.id;
        if (id && confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
          await AdminService.deleteProduct(id);
          this.render();
        }
      }
    });
  }
}