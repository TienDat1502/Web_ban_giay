// js/category.js

// 1. Lấy thông tin category từ URL (?cat=fg, ?cat=tf...)
function getCategoryFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('cat') || 'fg';
}

// 2. Cấu hình tiêu đề và mô tả cho từng loại danh mục
const categoryConfig = {
    'fg': { title: 'SÂN CỎ TỰ NHIÊN (FG)', breadcrumb: 'Sân Cỏ Tự Nhiên' },
    'tf': { title: 'SÂN CỎ NHÂN TẠO (TF)', breadcrumb: 'Sân Cỏ Nhân Tạo' },
    'ic': { title: 'FUTSAL - SÂN TRONG NHÀ (IC)', breadcrumb: 'Futsal (IC)' },
    'mizuno': { title: 'THƯƠNG HIỆU MIZUNO', breadcrumb: 'Mizuno' },
    'accessories': { title: 'PHỤ KIỆN ĐÁ BÓNG', breadcrumb: 'Phụ Kiện' },
    'sale': { title: 'SALE OFF - GIẢM GIÁ SỐC', breadcrumb: 'Sale Off' }
};

// 3. Hàm Render sản phẩm (Phải giống hệt app.js để đồng bộ giao diện)
function renderProductCard(product) {
    if (!product) return '';
    return `
        <div class="product-card">
            <a href="chitietsp.html?id=${product.id}" class="product-link">
                <div class="product-image">
                    <img src="${product.img}" alt="${product.title}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-info-text">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        <span class="current-price">${Utils.formatMoney(product.price)}</span>
                        ${product.oldPrice ? `<span class="old-price">${Utils.formatMoney(product.oldPrice)}</span>` : ""}
                    </div>
                </div>
            </a>
            <div class="product-card-actions">
                <button class="btn-add-cart" onclick="handleAddToCart(${product.id})" title="Thêm vào giỏ">
                    <i class="fas fa-cart-plus"></i>
                </button>
                <button class="btn-buy-now" onclick="handleBuyNow(${product.id})">
                    MUA NGAY
                </button>
            </div>
        </div>
    `;
}
function performAddToCart(productId, quantity = 1, size = "40") {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return null;

    let cart = Utils.getCart();
    const existingItem = cart.find(item => item.id === productId && item.size === size);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.title,
            price: product.price,
            image: product.img,
            quantity: quantity,
            size: size
        });
    }
    Utils.saveCart(cart);
    return product.title;
}

window.handleAddToCart = function(productId) {
    const title = performAddToCart(productId);
    if (title) alert(`Đã thêm "${title}" vào giỏ hàng!`);
};

window.handleBuyNow = function(productId) {
    const title = performAddToCart(productId);
    if (title) window.location.href = 'thanhtoan.html';
};

// 4. Logic lọc sản phẩm
function filterProducts() {
    const currentCat = getCategoryFromURL();
    let filtered = [];

    // Lọc theo loại
    if (currentCat === 'sale') {
        filtered = allProducts.filter(p => p.status === 'sale' || p.badge?.includes('%'));
    } else if (currentCat === 'mizuno') {
        filtered = allProducts.filter(p => p.brand === 'mizuno');
    } else if (currentCat === 'accessories') {
        filtered = allProducts.filter(p => p.category === 'accessories');
    } else {
        // Lọc theo sân (fg, tf, ic)
        filtered = allProducts.filter(p => p.category === currentCat);
    }

    return filtered;
}

// 5. Hiển thị lên giao diện
function initCategoryPage() {
    const currentCat = getCategoryFromURL();
    const config = categoryConfig[currentCat] || categoryConfig['fg'];

    // Cập nhật tiêu đề và breadcrumb
    const titleElem = document.getElementById('categoryTitle');
    const breadcrumbElem = document.getElementById('breadcrumbCat');
    if (titleElem) titleElem.textContent = config.title;
    if (breadcrumbElem) breadcrumbElem.textContent = config.breadcrumb;

    // Lấy danh sách sản phẩm đã lọc
    const productsToShow = filterProducts();
    const container = document.getElementById('categoryProductList');
    const countElem = document.getElementById('productCount');

    if (countElem) countElem.textContent = productsToShow.length;

    if (container) {
        if (productsToShow.length === 0) {
            container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 50px;">Hiện chưa có sản phẩm nào trong mục này.</p>`;
        } else {
            container.innerHTML = productsToShow.map(renderProductCard).join("");
        }
    }
}

// 6. Hàm addToCart (Cần copy từ app.js sang hoặc để trong utils nếu muốn dùng chung)
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = Utils.getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.title,
            price: product.price,
            image: product.img,
            quantity: 1,
            size: "40"
        });
    }

    Utils.saveCart(cart);
    alert(`Đã thêm "${product.title}" vào giỏ hàng!`);
}

// Khởi chạy
document.addEventListener('DOMContentLoaded', initCategoryPage);