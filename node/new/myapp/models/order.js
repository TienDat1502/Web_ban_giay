// models/order.js
var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var order = new Schema({
    // Mã đơn hàng (VD: DH123456)
    orderNumber: { type: String, required: true }, 

    // Thông tin người nhận
    customer: {
        name: String,
        email: String,
        phone: String,
        address: String
    },

    // QUAN TRỌNG: Lưu danh sách sản phẩm (để biết mua size nào, giày nào)
    items: [
        {
            id: String,       // ID sản phẩm
            name: String,
            price: Number,
            quantity: Number,
            size: String,     // Lưu size giày (38, 39, 40...)
            image: String
        }
    ],

    total: String,   // Tổng tiền (Lưu dạng chuỗi "1.000.000đ" hoặc số tùy logic)
    payment: String, // Phương thức thanh toán
    shipping: String, // Phương thức vận chuyển
    
    status: { type: String, default: "pending" }, // pending, completed, cancel
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('order', order);