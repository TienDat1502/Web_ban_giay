const User = require('../models/users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const getAllUsers = async function(req, res, next) {
    try{
        // kết nối csdl
        // kết nối bảng user/collection user => models/user.js
        // lấy dữ liệu
        var data = await User.find();
        var users = data.map(item => {
            return{
                id: item._id,
                full_name: item.full_name,
                email: item.email,
                password: item.password,
                phone: item.phone,
                address: item.address,
                role: item.role,
                create_at: item.create_at
            }
        })
        res.json(users);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}
const getUserById = async function(req, res, next) {
        try{
            let id = req.params.id;
            let item = await User.findById(id);
            if(!item){
                return res.status(404).json({message: 'Product not found'});
            }
            res.json({
                id: item._id,
                full_name: item.full_name,
                email: item.email,
                password: item.password,
                phone: item.phone,
                address: item.address,
                role: item.role,
                create_at: item.create_at
            });
        }catch(err){
            res.status(500).json({message: err.message});
        }
    }
    const registerUser = async function(req, res) {
        try {
            let { name, email, password } = req.body;
    
            // Kiểm tra email trùng
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: 'Email này đã được sử dụng!' });
            }
    
            // Mã hóa mật khẩu
            const salt = bcrypt.genSaltSync(10);
            const hash = bcrypt.hashSync(password, salt);
    
            // Tạo user mới (Ánh xạ 'name' -> 'full_name')
            let user = new User({
                full_name: name, // Quan trọng: Mapping đúng trường
                email: email,
                password: hash,
                role: 'user', // Mặc định là user thường
                phone: 'N/A',
                address: 'N/A'
            });
    
            await user.save();
            res.status(201).json({ message: "Đăng ký thành công", user });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    };
    const login = async function(req, res) {
        try {
            let { email, password } = req.body;
    
            // Tìm user
            let user = await User.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: 'Email không tồn tại' });
            }
    
            // So sánh mật khẩu
            const isMatch = bcrypt.compareSync(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Sai mật khẩu' });
            }
    
            // Tạo Token (Vé vào cửa)
            const access_token = jwt.sign(
                { user: { id: user._id, role: user.role } },
                "dat",
                { expiresIn: '1d' } // Hết hạn sau 1 ngày
            );
    
            // Trả về Token và thông tin User
            res.json({
                message: "Login thành công",
                access_token, // Frontend sẽ lưu cái này
                user: {
                    id: user._id,
                    full_name: user.full_name,
                    email: user.email,
                    role: user.role
                }
            });
    
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    };
    const updateUser = async function(req, res, next) {
        try {
            const { id } = req.params;
            const updateData = req.body; // Dữ liệu gửi lên: { phone, address, ... }
    
            // Tìm và cập nhật
            const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });
    
            if (!updatedUser) {
                return res.status(404).json({ message: "User not found" });
            }
    
            res.json({ 
                message: "Update successful", 
                user: {
                    id: updatedUser._id,
                    email: updatedUser.email,
                    name: updatedUser.name,
                    phone: updatedUser.phone,    // Quan trọng: Trả về sđt mới
                    address: updatedUser.address // Quan trọng: Trả về địa chỉ mới
                }
            });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
    const changePassword = async function(req, res, next){
        try {
            let id = req.params.id;
            let {old_password, new_password, confirm_password} = req.body;
            let user = await User.findById(id);
            if (!user) {
                return res.status(404).json({message: 'User not found'});
            }
            const isMatch = await bcrypt.compare(old_password, user.password);
                if(!isMatch){
                    return res.status(400).json({message: 'Old password is incorrect'});
}

            if(new_password !== confirm_password){
                return res.status(400).json({message: 'New password and confirm password do not match'});
            }
            // user.password = new_password;
            user.password = await bcrypt.hash(new_password, 10);
            await user.save();
            res.status(202).json({message: 'Password changed successfully'});
        } catch (err) {
            res.status(500).json({message: err.message});
        }
    }
    const changeRole = async function(req, res, next){
        try {
            let id = req.params.id;
            let {role} = req.body;
            let user = await User.findById(id);
            if (!user) {
                return res.status(404).json({message: 'User not found'});
            }
            user.role = role || user.role;
            await user.save();
            res.status(202).json({
                id: user._id,
                full_name: user.full_name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role
            });
        } catch (err) {
            res.status(500).json({message: err.message});
        }
    }
    const deleteUser = async function(req, res, next) {
        try {
            let id = req.params.id;
            
            // Sử dụng User.findByIdAndDelete(id) theo yêu cầu của bạn
            let deletedUser = await User.findByIdAndDelete(id);
            
            if (!deletedUser) {
                return res.status(404).json({ message: 'Không tìm thấy người dùng để xóa' });
            }
            
            res.status(200).json({ message: 'Người dùng đã được xóa thành công' });
        } catch (err) {
            // Trả về lỗi 500 nếu ID không đúng định dạng hoặc lỗi server
            res.status(500).json({ message: err.message });
        }
    }
module.exports = {getAllUsers, getUserById, registerUser, updateUser, changePassword, changeRole, login, deleteUser};