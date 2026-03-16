var Order = require('../models/order');
var mongoose = require('mongoose');
// 1. Lấy danh sách đơn hàng
const getAllOrder = async function(req, res, next) {
    try {
        let query = {};
        if (req.query['customer.email']) {
            query = { 'customer.email': req.query['customer.email'] };
        }
        
        let data = await Order.find(query).sort({ date: -1 });
        
        let order = data.map(item => {
            return {
                id: item._id,
                // --- BỔ SUNG DÒNG NÀY ---
                name: item.customer ? item.customer.name : "", // Lấy tên khách
                // ------------------------
                user_email: item.customer ? item.customer.email : "", 
                address: item.customer ? item.customer.address : "",
                phone: item.customer ? item.customer.phone : "",
                
                total_amount: item.total,      
                created_at: item.date,         
                payment_method: item.payment,  
                
                status: item.status,
                items: item.items
            }
        })
        res.json(order)
    } catch(err) {
        res.status(500).json({message: err.message});
    }
}
// 2. Lấy chi tiết 1 đơn hàng (Cần cho trang admin-detail và lịch sử)
const getOrderById = async (req, res, next) => {
    try {
        const { id } = req.params;
        let order = null;

        // 1. Thử tìm bằng ID của MongoDB
        if (mongoose.Types.ObjectId.isValid(id)) {
            order = await Order.findById(id);
        }

        // 2. Nếu không có, thử tìm bằng Mã đơn hàng (VD: DH123456)
        if (!order) {
            order = await Order.findOne({ orderNumber: id });
        }

        // 3. Nếu vẫn không thấy -> Báo lỗi 404
        if (!order) {
            return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
        }

        res.json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 3. Cập nhật trạng thái đơn hàng
const updateStatus = async function(req, res, next) {
    try {
        const { id } = req.params; 
        const { status } = req.body; 

        // Cập nhật trạng thái
        const updatedOrder = await Order.findByIdAndUpdate(
            id, 
            { status: status }, 
            { new: true } 
        );

        if (!updatedOrder) {
            return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
        }

        res.json({ message: "Success", order: updatedOrder });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 4. Tạo đơn hàng mới
const createOrder = async (req, res, next) => {
    try {
        const data = req.body;
        const orderCode = data.orderNumber || "DH" + Date.now().toString().slice(-6);

        const newOrder = new Order({
            orderNumber: orderCode,
            customer: data.customer, 
            items: data.items,       
            total: data.total,       // Lưu đúng trường total
            payment: data.payment || "COD",
            shipping: data.shipping || "standard",
            status: "pending",
            date: new Date()
        });

        await newOrder.save();
        res.status(201).json({ message: "Success", order: newOrder });
    } catch (err) {
        res.status(500).json({ message: "Lỗi tạo đơn hàng: " + err.message });
    }
}

module.exports = { getAllOrder, getOrderById, updateStatus, createOrder };