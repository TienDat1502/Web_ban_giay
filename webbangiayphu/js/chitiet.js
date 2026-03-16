// js/chitiet.js

document.addEventListener('DOMContentLoaded', function() {
    // 1. LẤY ID TỪ URL (Ví dụ: ?id=1)
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    // 2. TÌM SẢN PHẨM TRONG DỮ LIỆU GỐC (allProducts từ data.js)
    const product = allProducts.find(p => p.id === productId);

    if (product) {
        // 3. ĐỔ DỮ LIỆU VÀO GIAO DIỆN
        document.querySelector('.product-info h1').textContent = product.title;
        document.querySelector('.current-price').textContent = Utils.formatMoney(product.price);
        
        // Xử lý giá cũ và badge giảm giá
        const oldPriceElem = document.querySelector('.old-price');
        const badgeElem = document.querySelector('.product-badge');

        if (product.oldPrice && parseInt(product.oldPrice) > 0) {
            oldPriceElem.style.display = 'inline';
            oldPriceElem.textContent = Utils.formatMoney(product.oldPrice);
            
            const discount = Math.round((1 - product.price / product.oldPrice) * 100);
            badgeElem.style.display = 'block';
            badgeElem.textContent = `-${discount}%`;
        } else {
            oldPriceElem.style.display = 'none';
            badgeElem.style.display = 'none';
        }

        // Đổ ảnh chính và ảnh thumbnails
        document.getElementById('mainImg').src = product.img;
        document.querySelectorAll('.thumbnail img').forEach(img => {
            img.src = product.img;
        });

        // Cập nhật Breadcrumb
        const breadcrumbStrong = document.querySelector('.breadcrumb strong');
        if (breadcrumbStrong) breadcrumbStrong.textContent = product.title;

        // 4. HIỂN THỊ SẢN PHẨM LIÊN QUAN
        renderRelatedProducts(product);

        // 5. XỬ LÝ CHỌN SIZE
        const sizeOptions = document.querySelectorAll('.size-option');
        sizeOptions.forEach(opt => {
            opt.addEventListener('click', function() {
                sizeOptions.forEach(s => s.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // 6. XỬ LÝ TĂNG GIẢM SỐ LƯỢNG
        const qtyInput = document.getElementById('product-qty');
        const btnMinus = document.querySelector('.qty-btn.minus');
        const btnPlus = document.querySelector('.qty-btn.plus');

        if (btnMinus && btnPlus && qtyInput) {
            btnMinus.onclick = () => {
                let val = parseInt(qtyInput.value);
                if (val > 1) qtyInput.value = val - 1;
            };
            btnPlus.onclick = () => {
                let val = parseInt(qtyInput.value);
                qtyInput.value = val + 1;
            };
        }

        // 7. XỬ LÝ NÚT THÊM GIỎ HÀNG & MUA NGAY
        const btnAddToCart = document.querySelector('.btn-cart');
        const btnBuyNow = document.querySelector('.btn-buy');

        function getSelectedInfo() {
            const activeSizeElem = document.querySelector('.size-option.active');
            const size = activeSizeElem ? activeSizeElem.innerText : "40";
            const qty = parseInt(qtyInput.value) || 1;
            return { size, qty };
        }

        if (btnAddToCart) {
            btnAddToCart.onclick = function() {
                const info = getSelectedInfo();
                addToCartFromDetail(product.id, info.qty, info.size);
                alert(`Đã thêm ${info.qty} đôi ${product.title} (Size ${info.size}) vào giỏ hàng!`);
            };
        }

        if (btnBuyNow) {
            btnBuyNow.onclick = function() {
                const info = getSelectedInfo();
                addToCartFromDetail(product.id, info.qty, info.size);
                window.location.href = 'thanhtoan.html'; 
            };
        }

    } else {
        // Nếu ID không tồn tại hoặc lỗi URL
        alert("Sản phẩm không tồn tại!");
        window.location.href = 'index.html';
    }
});

/**
 * HÀM HIỂN THỊ SẢN PHẨM LIÊN QUAN
 * Lọc theo Brand (Hãng) hoặc Category (Loại sân)
 */
function renderRelatedProducts(currentProduct) {
    const container = document.getElementById('relatedProductList');
    if (!container) return;

    // Lọc: Cùng hãng HOẶC cùng loại sân, nhưng phải khác ID đôi đang xem
    const related = allProducts.filter(p => 
        (p.brand === currentProduct.brand || p.category === currentProduct.category) && 
        p.id !== currentProduct.id
    );

    // Lấy tối đa 4 sản phẩm
    const productsToShow = related.slice(0, 4);

    if (productsToShow.length > 0) {
        // Sử dụng hàm renderProductCard đã có trong js/app.js
        container.innerHTML = productsToShow.map(p => renderProductCard(p)).join('');
    } else {
        // Nếu không có sp liên quan nào thì hiện 4 sp bất kỳ
        const randomProducts = allProducts.filter(p => p.id !== currentProduct.id).slice(0, 4);
        container.innerHTML = randomProducts.map(p => renderProductCard(p)).join('');
    }
}

/**
 * HÀM HỖ TRỢ LƯU VÀO GIỎ HÀNG
 */
function addToCartFromDetail(productId, qty, size) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = Utils.getCart();
    
    // Tìm sp cùng ID và cùng Size
    const existingItem = cart.find(item => item.id === productId && item.size === size);

    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.title,
            price: product.price,
            image: product.img,
            quantity: qty,
            size: size
        });
    }

    Utils.saveCart(cart);
}