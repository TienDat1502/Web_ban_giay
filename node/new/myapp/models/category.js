var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var CategorySchema = new Schema({
    // Đổi ObjectID -> String để lưu được mã "fg", "tf", "ic"
    id: { 
        type: String, 
        required: true, 
        unique: true 
    }, 
    
    name: {
        type: String,
        required: true,
        default: "Chưa đặt tên"
    },
    
    // Bắt buộc phải thêm trường này để hiện ảnh nền
    image: {
        type: String,
        default: "images/default-category.jpg"
    }
});

// Tham số thứ 3 'categories' giúp Mongoose trỏ đúng vào collection chứa dữ liệu của bạn
module.exports = mongoose.model('Category', CategorySchema, 'categories');