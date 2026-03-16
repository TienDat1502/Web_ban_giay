
// Mã voucher
const vouchers = {
    'WELCOME10': { type: 'percent', value: 10, desc: 'Giảm 10%' },
    'FREESHIP': { type: 'fixed', value: 30000, desc: 'Miễn phí ship' },
    'SAVE50K': { type: 'fixed', value: 50000, minOrder: 500000, desc: 'Giảm 50K' },
    'SUMMER20': { type: 'percent', value: 20, minOrder: 1000000, desc: 'Giảm 20%' }
};

let discountAmount = 0;
let appliedVoucher = null;

// Update cart badge
function updateCartBadge() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems;
    document.getElementById('itemCount').textContent = totalItems;
    document.getElementById('totalItems').textContent = totalItems;
}

let cartItems = Utils.getCart(); // Lấy từ storage thật
// Render cart items
function renderCartItems() {
    let cart = Utils.getCart();
    const container = document.getElementById('cartItemsList');
    if (!container) return;

    if (cart.length === 0) {
        document.getElementById('emptyCart').style.display = 'block';
        document.getElementById('cartContent').style.display = 'none';
        return;
    }

    document.getElementById('emptyCart').style.display = 'none';
    document.getElementById('cartContent').style.display = 'block';

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="col-product">
                <img src="${item.image}" class="item-img" onerror="this.src='image/logo1.png'">
                <div class="item-info">
                    <div style="font-weight: bold; margin-bottom: 5px;">${item.name}</div>
                    <div style="font-size: 12px; color: #777;">Size: ${item.size}</div>
                </div>
            </div>
            
            <div class="col-price">${Utils.formatMoney(item.price)}</div>
            
            <div class="col-quantity">
                <div class="quantity-control">
                    <button onclick="changeQty(${item.id}, -1)">-</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            
            <div class="col-total">${Utils.formatMoney(item.price * item.quantity)}</div>
            
            <div class="col-action">
                <button onclick="removeItem(${item.id})" style="border:none; background:none; cursor:pointer; color:#999;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    updateSummary();
}

function changeQty(id, delta) {
    let cart = Utils.getCart();
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity < 1) return removeItem(id);
        Utils.saveCart(cart);
        renderCartItems();
    }
}

function removeItem(id) {
    let cart = Utils.getCart();
    cart = cart.filter(i => i.id !== id);
    Utils.saveCart(cart);
    renderCartItems();
}

function updateSummary() {
    let cart = Utils.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Cập nhật text "Tạm tính (X sản phẩm)"
    document.getElementById('totalItems').innerText = totalCount;
    document.getElementById('subtotalAmount').innerText = Utils.formatMoney(subtotal);
    document.getElementById('totalAmount').innerText = Utils.formatMoney(subtotal);
    
    // Cập nhật số lượng trên icon giỏ hàng header
    document.querySelectorAll('.cart-count').forEach(el => el.innerText = totalCount);
}

// Attach event listeners
function attachEventListeners() {
    // Quantity buttons
    document.querySelectorAll('.qty-btn.minus').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            updateQuantity(id, -1);
        });
    });

    document.querySelectorAll('.qty-btn.plus').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            updateQuantity(id, 1);
        });
    });

    // Remove buttons
    document.querySelectorAll('.item-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            removeItem(id);
        });
    });
}

// Update quantity
function updateQuantity(id, change) {
    const item = cartItems.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) return removeItem(id);
        Utils.saveCart(cartItems);
        renderCartItems();
    }
}

// Remove item
function removeItem(id) {
    if (confirm('Xóa sản phẩm này?')) {
        cartItems = cartItems.filter(i => i.id !== id);
        Utils.saveCart(cartItems);
        renderCartItems();
    }
}

// Calculate total
function calculateTotal() {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('subtotalAmount').textContent = Utils.formatMoney(subtotal);
    document.getElementById('totalAmount').textContent = Utils.formatMoney(subtotal); // Chưa tính voucher
}

// Update shipping notice
function updateShippingNotice(subtotal) {
    const freeShippingThreshold = 500000;
    const remaining = freeShippingThreshold - subtotal;
    const notice = document.getElementById('shippingNotice');

    if (remaining <= 0) {
        notice.innerHTML = '<strong style="color: #27ae60;">Bạn được miễn phí vận chuyển! 🎉</strong>';
    } else {
        notice.innerHTML = `Mua thêm <strong>${formatMoney(remaining)}</strong> để được miễn phí ship`;
    }
}

// Apply voucher
function applyVoucher() {
    const input = document.getElementById('voucherInput');
    const code = input.value.trim().toUpperCase();

    if (!code) {
        alert('Vui lòng nhập mã giảm giá!');
        return;
    }

    const voucher = vouchers[code];
    if (!voucher) {
        alert('Mã giảm giá không hợp lệ!');
        input.value = '';
        return;
    }

    const { subtotal } = calculateTotal();

    if (voucher.minOrder && subtotal < voucher.minOrder) {
        alert(`Đơn hàng tối thiểu ${formatMoney(voucher.minOrder)} để áp dụng mã này!`);
        return;
    }

    if (voucher.type === 'percent') {
        discountAmount = Math.floor(subtotal * voucher.value / 100);
    } else {
        discountAmount = voucher.value;
    }

    appliedVoucher = code;
    calculateTotal();

    alert(`Áp dụng thành công! ${voucher.desc}`);
    
    const btn = document.getElementById('btnApplyVoucher');
    btn.textContent = 'Đã áp dụng';
    btn.style.background = '#27ae60';
    btn.disabled = true;
    input.disabled = true;
}

// Clear cart
function clearCart() {
    if (cartItems.length === 0) return;

    if (confirm('Bạn có chắc muốn xóa toàn bộ giỏ hàng?')) {
        cartItems = [];
        discountAmount = 0;
        appliedVoucher = null;
        renderCartItems();
        calculateTotal();
    }
}

// Checkout
function proceedToCheckout() {
    if (cartItems.length === 0) {
        alert('Giỏ hàng trống!');
        return;
    }

    // Lưu vào localStorage (trong thực tế)
    // localStorage.setItem('cart', JSON.stringify(cartItems));
    
    // Chuyển sang trang checkout
    window.location.href = 'checkout.html';
}

// Render suggested products
function renderSuggestedProducts() {
    const container = document.getElementById('suggestedProducts');
    
    // Lấy từ data.js nếu có, hoặc dùng data mẫu
    const suggestedItems = typeof products !== 'undefined' ? products.slice(0, 4) : [
        {
            img: "image/giay4.jpg",
            badge: "Hot",
            title: "Nike Phantom GT2 Elite",
            price: "2,990,000₫",
            oldPrice: "3,990,000₫",
            link: "chitietsp.html"
        },
        {
            img: "image/giay1.jpg",
            badge: "Mới",
            title: "Puma Future Ultimate",
            price: "2,650,000₫",
            oldPrice: "",
            link: "chitietsp.html"
        },
        {
            img: "image/giay2.jpg",
            badge: "-25%",
            title: "Adidas X Speedportal",
            price: "2,450,000₫",
            oldPrice: "3,200,000₫",
            link: "chitietsp.html"
        },
        {
            img: "image/giay3.jpg",
            badge: null,
            title: "Nike Tiempo Legend 9",
            price: "2,790,000₫",
            oldPrice: "",
            link: "chitietsp.html"
        }
    ];

    container.innerHTML = suggestedItems.map(p => `
        <div class="product-card">
            <a href="${p.link}" class="product-link">
                <div class="product-image">
                    <img src="${p.img}" alt="${p.title}">
                    ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                </div>
                <div class="product-info-text">
                    <h3 class="product-title">${p.title}</h3>
                </div>
            </a>

            <div class="product-action-bottom">
                <div class="product-price">
                    ${p.price}
                    ${p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : ''}
                </div>

                <button class="buy-now-btn btn-add-to-cart">
                    <i class="fas fa-shopping-cart"></i> THÊM VÀO GIỎ
                </button>
            </div>
        </div>
    `).join('');

    // Add to cart from suggested products
    document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Sản phẩm đã được thêm vào giỏ hàng!');
        });
    });
}
function renderSuggestedProducts() {
    const container = document.getElementById('suggestedProducts');
    if (!container) return;

    // Lấy 4 sản phẩm đầu tiên từ data.js để gợi ý
    const suggestedItems = allProducts.slice(0, 4);

    container.innerHTML = suggestedItems.map(p => `
        <div class="product-card">
            <a href="chitietsp.html?id=${p.id}" class="product-link">
                <div class="product-image">
                    <img src="${p.img}" alt="${p.title}">
                    ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                </div>
                <div class="product-info-text">
                    <h3 class="product-title">${p.title}</h3>
                    <div class="product-price">
                        <span class="current-price">${Utils.formatMoney(p.price)}</span>
                        ${p.oldPrice ? `<span class="old-price">${Utils.formatMoney(p.oldPrice)}</span>` : ''}
                    </div>
                </div>
            </a>

            <div class="product-card-actions">
                <button class="btn-add-cart" onclick="handleAddToCart(${p.id})" title="Thêm vào giỏ">
                    <i class="fas fa-cart-plus"></i>
                </button>
                <button class="btn-buy-now" onclick="handleBuyNow(${p.id})">
                    MUA NGAY
                </button>
            </div>
        </div>
    `).join('');
}

// 2. Bổ sung các hàm xử lý nút bấm (Để các nút ở trên hoạt động được)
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
    if (title) {
        alert(`Đã thêm "${title}" vào giỏ hàng!`);
        renderCartItems(); // Vẽ lại giỏ hàng ngay lập tức để cập nhật số lượng
    }
};

window.handleBuyNow = function(productId) {
    const title = performAddToCart(productId);
    if (title) {
        renderCartItems(); // Cập nhật lại danh sách
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Cuộn lên đầu trang xem giỏ hàng
    }
};
function proceedToCheckout() {
    let cart = Utils.getCart();
    
    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống. Vui lòng thêm sản phẩm trước khi thanh toán!');
        return;
    }

    // Chuyển hướng sang trang thanh toán (thanhtoan.html hoặc checkout.html tùy tên file của bạn)
    window.location.href = 'thanhtoan.html'; 
}

// Đảm bảo đã gán sự kiện cho nút trong hàm init hoặc DOMContentLoaded
document.getElementById('btnCheckout').addEventListener('click', proceedToCheckout);

// Gọi hàm gợi ý khi load trang
document.addEventListener('DOMContentLoaded', function() {
    renderCartItems();
    renderSuggestedProducts();
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderCartItems();
    calculateTotal();
    renderSuggestedProducts();

    // Event listeners
    document.getElementById('btnApplyVoucher').addEventListener('click', applyVoucher);
    document.getElementById('btnClearCart').addEventListener('click', clearCart);
    document.getElementById('btnCheckout').addEventListener('click', proceedToCheckout);
});