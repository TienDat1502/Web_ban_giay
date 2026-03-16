// // js/thanhtoan.js

// // 1. Dữ liệu Quận/Huyện mẫu (Bạn có thể bổ sung thêm)
// const districtsData = {
//     'hcm': ['Quận 1', 'Quận 3', 'Quận 7', 'Quận 10', 'Tân Bình', 'Phú Nhuận', 'Bình Thạnh'],
//     'hanoi': ['Ba Đình', 'Hoàn Kiếm', 'Đống Đa', 'Hai Bà Trưng', 'Cầu Giấy', 'Long Biên'],
//     'danang': ['Hải Châu', 'Thanh Khê', 'Sơn Trà', 'Ngũ Hành Sơn', 'Liên Chiểu'],
//     'cantho': ['Ninh Kiều', 'Bình Thủy', 'Cái Răng', 'Ô Môn', 'Thốt Nốt'],
//     'haiphong': ['Hồng Bàng', 'Ngô Quyền', 'Lê Chân', 'Hải An', 'Kiến An']
// };

// document.addEventListener('DOMContentLoaded', function() {
//     const cart = Utils.getCart();

//     // Nếu không có hàng mà vào trang thanh toán thì chuyển về trang chủ
//     if (cart.length === 0) {
//         alert("Giỏ hàng của bạn đang trống!");
//         window.location.href = 'index.html';
//         return;
//     }

//     // Khởi tạo giao diện
//     renderCheckoutSummary(cart);
//     initLocationSelector();
//     initShippingHandler();
//     initPaymentHandler();
//     initOrderAction();
// });

// /**
//  * 2. Hiển thị tóm tắt đơn hàng ở cột bên phải
//  */
// function renderCheckoutSummary(cart) {
//     const container = document.getElementById('cartItems');
//     if (!container) return;

//     container.innerHTML = cart.map(item => `
//         <div class="cart-item" style="display: flex; gap: 10px; margin-bottom: 15px; align-items: center;">
//             <img src="${item.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">
//             <div style="flex: 1;">
//                 <div style="font-weight: bold; font-size: 14px;">${item.name}</div>
//                 <div style="font-size: 12px; color: #666;">Size: ${item.size} | Số lượng: ${item.quantity}</div>
//             </div>
//             <div style="font-weight: bold; color: #e74c3c;">
//                 ${Utils.formatMoney(item.price * item.quantity)}
//             </div>
//         </div>
//     `).join('');

//     calculateFinalTotal();
// }

// /**
//  * 3. Xử lý chọn Tỉnh/Thành -> hiện Quận/Huyện tương ứng
//  */
// function initLocationSelector() {
//     const provinceSelect = document.getElementById('province');
//     const districtSelect = document.getElementById('district');

//     if (!provinceSelect || !districtSelect) return;

//     provinceSelect.addEventListener('change', function() {
//         const province = this.value;
//         districtSelect.innerHTML = '<option value="">Chọn Quận/Huyện</option>';

//         if (districtsData[province]) {
//             districtsData[province].forEach(dist => {
//                 const option = document.createElement('option');
//                 option.value = dist;
//                 option.textContent = dist;
//                 districtSelect.appendChild(option);
//             });
//         }
//     });
// }

// /**
//  * 4. Tính toán tổng tiền cuối cùng
//  */
// function calculateFinalTotal() {
//     const cart = Utils.getCart();
//     const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
//     // Lấy phí ship từ radio đang chọn
//     const activeShipping = document.querySelector('input[name="shipping"]:checked');
//     let shippingFee = 30000; // Mặc định
//     if (activeShipping) {
//         // Tìm text giá tiền trong label của radio đó
//         const priceText = activeShipping.parentElement.querySelector('.option-price').innerText;
//         shippingFee = parseInt(priceText.replace(/\D/g, ''));
//     }

//     const total = subtotal + shippingFee;

//     // Đổ vào HTML
//     document.getElementById('subtotal').textContent = Utils.formatMoney(subtotal);
//     document.getElementById('shippingFee').textContent = Utils.formatMoney(shippingFee);
//     document.getElementById('totalAmount').textContent = Utils.formatMoney(total);
// }

// /**
//  * 5. Xử lý khi đổi phương thức vận chuyển hoặc thanh toán
//  */
// function initShippingHandler() {
//     const shippingRadios = document.querySelectorAll('input[name="shipping"]');
//     shippingRadios.forEach(r => {
//         r.addEventListener('change', calculateFinalTotal);
//     });
// }

// function initPaymentHandler() {
//     const paymentRadios = document.querySelectorAll('input[name="payment"]');
//     const bankInfoBox = document.getElementById('bankInfo');

//     paymentRadios.forEach(r => {
//         r.addEventListener('change', function() {
//             if (this.value === 'bank') {
//                 bankInfoBox.style.display = 'block';
//             } else {
//                 bankInfoBox.style.display = 'none';
//             }
//         });
//     });
// }

// /**
//  * 6. Xử lý nút ĐẶT HÀNG NGAY
//  */
// function initOrderAction() {
//     const btnPlaceOrder = document.getElementById('btnPlaceOrder');
//     if (!btnPlaceOrder) return;

//     btnPlaceOrder.addEventListener('click', function() {
//         // Kiểm tra form
//         if (!validateForm()) {
//             alert("Vui lòng nhập đầy đủ thông tin giao hàng có dấu (*)");
//             return;
//         }

//         // Tạo dữ liệu đơn hàng
//         const cart = Utils.getCart();
//         const orderId = 'DH' + Date.now().toString().slice(-6);
//         const provinceText = document.getElementById('province').options[document.getElementById('province').selectedIndex].text;
//         const district = document.getElementById('district').value;
//         const addressDetail = document.getElementById('address').value;
//         const paymentText = document.querySelector('input[name="payment"]:checked').parentElement.querySelector('.option-title').innerText;

//         const lastOrder = {
//             orderNumber: orderId,
//             customer: {
//                 name: document.getElementById('fullName').value,
//                 phone: document.getElementById('phone').value,
//                 email: document.getElementById('email').value,
//                 address: `${addressDetail}, ${district}, ${provinceText}`
//             },
//             items: cart,
//             total: document.getElementById('totalAmount').innerText,
//             payment: paymentText
//         };

//         // 1. Lưu đơn hàng vào LocalStorage để trang Success đọc
//         localStorage.setItem('lastOrder', JSON.stringify(lastOrder));
        
//         // 2. Xóa giỏ hàng sau khi đặt thành công
//         localStorage.removeItem('cart');

//         // 3. Hiển thị loading giả lập và chuyển trang
//         this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ĐANG XỬ LÝ...';
//         this.disabled = true;

//         setTimeout(() => {
//             window.location.href = 'order-success.html';
//         }, 1500);
//     });
// }

// /**
//  * 7. Hàm kiểm tra Form hợp lệ
//  */
// function validateForm() {
//     const fullName = document.getElementById('fullName').value.trim();
//     const phone = document.getElementById('phone').value.trim();
//     const email = document.getElementById('email').value.trim();
//     const province = document.getElementById('province').value;
//     const district = document.getElementById('district').value;
//     const address = document.getElementById('address').value.trim();

//     // Kiểm tra rỗng
//     if (!fullName || !phone || !email || !province || !district || !address) return false;

//     // Kiểm tra định dạng số điện thoại (đơn giản)
//     const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/g;
//     if (!phoneRegex.test(phone)) {
//         alert("Số điện thoại không đúng định dạng!");
//         return false;
//     }

//     return true;
// }