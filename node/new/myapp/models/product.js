var mongoose = require("mongoose"); 
var Schema = mongoose.Schema;

var product = new Schema({
    // Các trường cơ bản
    name: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    sale_price: { type: Number, default: 0 },
    
    // --- CÁC TRƯỜNG MỚI QUAN TRỌNG ---
    oldPrice: { type: Number }, // Giá cũ (để gạch ngang)
    badge: { type: String },    // Nhãn: "Mới", "-20%"...
    
    // Đổi category_id -> category (String) để khớp với bộ lọc "fg", "tf"
    category: { type: String }, 
    
    // Đổi brand_id -> brand (String) để khớp với bộ lọc "nike", "adidas"
    brand: { type: String },
    
    // SỬA QUAN TRỌNG: Đổi status từ Boolean -> String
    // Để nhận được giá trị "new", "hot", "sale"
    status: { type: String, default: "normal" }, 
    // ---------------------------------

    image: { type: String, default: "no image" },
    description: { type: String, default: "no description" },
    
    // Giữ lại sizes nếu bạn muốn dùng sau này
    sizes: [{
        size_id: Schema.ObjectId,
        quantity: { type: Number, default: 0 }
    }],
    
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('product', product);