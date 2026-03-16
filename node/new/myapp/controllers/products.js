// controllers/products.js
var Product = require('../models/product');

/**
 * 1. Lấy tất cả sản phẩm (Có hỗ trợ lọc theo query)
 */
const getAllProducts = async function(req, res, next) {
    try {
        let filter = {};

        // Lọc theo danh mục (Ví dụ: ?category=fg)
        if (req.query.category) {
            filter.category = req.query.category;
        }

        // Lọc theo thương hiệu (Ví dụ: ?brand=nike)
        if (req.query.brand) {
            filter.brand = req.query.brand;
        }

        // Lọc theo trạng thái (Ví dụ: ?status=new)
        if (req.query.status) {
            filter.status = req.query.status;
        }

        // Tìm kiếm theo tên
        if (req.query.name_like) {
            filter.name = { $regex: req.query.name_like, $options: 'i' };
        }

        const products = await Product.find(filter);
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/**
 * 2. Lấy chi tiết một sản phẩm theo ID
 */
const getProductbyId = async function(req, res, next) {
    try {
        let id = req.params.id;
        let item = await Product.findById(id);
        if (!item) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(item);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/**
 * 3. Thêm sản phẩm mới (Đã đồng bộ trường brand/category)
 */
const createProduct = async function(req, res, next) {
    try {
        // Hứng đúng tên trường từ AdminProductController.ts gửi lên
        let { name, price, sale_price, brand, category, description, image, color, status } = req.body;

        let newProduct = new Product({
            name,
            price,
            sale_price: sale_price || price,
            brand,      // Kiểu String khớp với Model
            category,   // Kiểu String khớp với Model
            description: description || "no description",
            image: image || "no image",
            color: color || "N/A",
            status: status || "new",
            sizes: []   // Khởi tạo mảng rỗng để tránh lỗi CastError ObjectId
        });

        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (err) {
        console.error("Lỗi Create Product:", err);
        res.status(500).json({ message: err.message });
    }
};

/**
 * 4. Cập nhật sản phẩm
 */
const updateProduct = async function(req, res, next) {
    try {
        let id = req.params.id;
        let updateData = req.body;

        if (updateData.sizes) delete updateData.sizes;

        // Kiểm tra tên trùng lặp nếu có thay đổi tên
        if (updateData.name) {
            let checkName = await Product.find({ name: updateData.name });
            if (checkName.length > 0 && checkName[0]._id.toString() !== id) {
                return res.status(400).json({ message: 'Product name already exists' });
            }
        }

        // Cập nhật và trả về dữ liệu mới nhất
        let updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(updatedProduct);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/**
 * 5. Xóa sản phẩm
 */
const deleteProduct = async function(req, res, next) {
    try {
        let id = req.params.id;
        let deleted = await Product.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/**
 * 6. Cập nhật nhanh trạng thái (Dùng cho kích hoạt/ẩn sản phẩm)
 */
const updateProductStatus = async function(req, res, next) {
    try {
        let { id, status } = req.params;
        let p = await Product.findById(id);
        if (!p) {
            return res.status(404).json({ message: 'Product not found' });
        }
        // Chuyển đổi trạng thái nếu Backend dùng String cho status
        p.status = status; 
        await p.save();
        res.status(200).json({ id: p._id, name: p.name, status: p.status });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getAllProducts,
    getProductbyId,
    createProduct,
    updateProduct,
    deleteProduct,
    updateProductStatus
};