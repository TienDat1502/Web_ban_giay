// routes/orders.js

var express = require('express');
var router = express.Router();
var OrderController = require('../controllers/orders'); 

// 1. Lấy danh sách
router.get('/', OrderController.getAllOrder);

// 2. Tạo đơn hàng
router.post('/', OrderController.createOrder);

// --- BỔ SUNG DÒNG NÀY ĐỂ XEM CHI TIẾT ---
router.get('/:id', OrderController.getOrderById); 

// 3. Cập nhật trạng thái
router.patch('/:id', OrderController.updateStatus); 

module.exports = router;