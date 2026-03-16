

// // Tính tổng tiền
// function calculateTotal() {
//     const subtotal = orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//     const total = subtotal + orderData.shippingFee - orderData.discount;
//     return { subtotal, total };
// }

// // Render thông tin đơn hàng
// function renderOrderDetails() {
//     // Thông tin khách hàng
//     document.getElementById('orderNumber').textContent = orderData.orderNumber;
//     document.getElementById('customerName').textContent = orderData.customer.name;
//     document.getElementById('customerPhone').textContent = orderData.customer.phone;
//     document.getElementById('customerEmail').textContent = orderData.customer.email;
//     document.getElementById('notifyEmail').textContent = orderData.customer.email;
//     document.getElementById('shippingAddress').textContent = orderData.customer.address;
//     document.getElementById('paymentMethod').textContent = orderData.payment;
//     document.getElementById('shippingMethod').textContent = orderData.shipping;
// }

// // Render sản phẩm
// function renderOrderItems() {
//     const container = document.getElementById('orderItemsList');
    
//     container.innerHTML = orderData.items.map(item => `
//         <div class="order-item">
//             <div class="item-image">
//                 <img src="${item.image}" alt="${item.name}">
//             </div>
//             <div class="item-info">
//                 <div class="item-name">${item.name}</div>
//                 <div class="item-meta">Size: ${item.size}</div>
//                 <div class="item-price-qty">
//                     <span class="item-qty">Số lượng: ${item.quantity}</span>
//                     <span class="item-price">${formatMoney(item.price * item.quantity)}</span>
//                 </div>
//             </div>
//         </div>
//     `).join('');
// }

// // Render tổng tiền
// function renderOrderSummary() {
//     const { subtotal, total } = calculateTotal();
    
//     document.getElementById('subtotal').textContent = formatMoney(subtotal);
//     document.getElementById('shippingFee').textContent = formatMoney(orderData.shippingFee);
//     document.getElementById('totalAmount').textContent = formatMoney(total);
    
//     if (orderData.discount > 0) {
//         document.getElementById('discountRow').style.display = 'flex';
//         document.getElementById('discount').textContent = '-' + formatMoney(orderData.discount);
//     }
// }

// // Lấy order ID từ URL (nếu có)
// function getOrderIdFromURL() {
//     const urlParams = new URLSearchParams(window.location.search);
//     const orderId = urlParams.get('id');
    
//     if (orderId) {
//         orderData.orderNumber = orderId;
//     }
// }

// // Gửi email xác nhận (giả lập)
// function sendConfirmationEmail() {
//     console.log('Sending confirmation email to:', orderData.customer.email);
//     // Trong thực tế sẽ gọi API để gửi email
// }

// // Lưu đơn hàng vào localStorage (để theo dõi)
// function saveOrderToHistory() {
//     try {
//         let orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
//         orderHistory.unshift({
//             orderNumber: orderData.orderNumber,
//             date: new Date().toISOString(),
//             total: calculateTotal().total,
//             status: 'pending'
//         });
        
//         // Giới hạn lịch sử 10 đơn gần nhất
//         if (orderHistory.length > 10) {
//             orderHistory = orderHistory.slice(0, 10);
//         }
        
//         localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
        
//         // Xóa giỏ hàng
//         localStorage.removeItem('cart');
//     } catch (e) {
//         console.error('Failed to save order history:', e);
//     }
// }

// // Hiển thị confetti animation (tùy chọn)
// function showConfetti() {
//     // Có thể tích hợp thư viện confetti như canvas-confetti
//     console.log('🎉 Confetti animation!');
// }

// // Theo dõi chuyển đổi (Google Analytics, Facebook Pixel, etc.)
// function trackConversion() {
//     const { total } = calculateTotal();
    
//     // Google Analytics
//     if (typeof gtag !== 'undefined') {
//         gtag('event', 'purchase', {
//             transaction_id: orderData.orderNumber,
//             value: total,
//             currency: 'VND',
//             items: orderData.items.map(item => ({
//                 item_id: item.id,
//                 item_name: item.name,
//                 price: item.price,
//                 quantity: item.quantity
//             }))
//         });
//     }
    
//     // Facebook Pixel
//     if (typeof fbq !== 'undefined') {
//         fbq('track', 'Purchase', {
//             value: total,
//             currency: 'VND',
//             content_ids: orderData.items.map(item => item.id),
//             content_type: 'product'
//         });
//     }
    
//     console.log('Conversion tracked:', orderData.orderNumber, total);
// }

// // Tự động in đơn hàng (tùy chọn)
// function autoDownloadInvoice() {
//     // Có thể tạo PDF hoặc in tự động sau 3 giây
//     // setTimeout(() => {
//     //     if (confirm('Bạn có muốn tải hóa đơn không?')) {
//     //         window.print();
//     //     }
//     // }, 3000);
// }

// // Khởi tạo
// // js/order-success.js
// document.addEventListener('DOMContentLoaded', function() {
//     const orderData = JSON.parse(localStorage.getItem('lastOrder'));
    
//     if (!orderData) {
//         window.location.href = 'index.html';
//         return;
//     }

//     // Đổ dữ liệu
//     document.getElementById('orderNumber').textContent = orderData.orderNumber;
//     document.getElementById('customerName').textContent = orderData.customer.name;
//     document.getElementById('customerPhone').textContent = orderData.customer.phone;
//     document.getElementById('shippingAddress').textContent = orderData.customer.address;
//     document.getElementById('paymentMethod').textContent = orderData.payment;
//     document.getElementById('totalAmount').textContent = orderData.total;
    
//     const itemsList = document.getElementById('orderItemsList');
//     itemsList.innerHTML = orderData.items.map(item => `
//         <div class="item-row">
//             <span>${item.name} x ${item.quantity}</span>
//             <span>${Utils.formatMoney(item.price * item.quantity)}</span>
//         </div>
//     `).join('');
// });

// // Prevent back button (tùy chọn - ngăn người dùng quay lại trang checkout)
// // window.history.pushState(null, '', window.location.href);
// // window.onpopstate = function() {
// //     window.history.pushState(null, '', window.location.href);
// // };