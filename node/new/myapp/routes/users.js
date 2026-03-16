var express = require('express');
var router = express.Router();
var UserC = require('../controllers/users');
var authen = require('../middleware/authen');

/* Danh sách Route */

// Lấy tất cả user
router.get('/', UserC.getAllUsers);

// Lấy chi tiết user (Cần authen)
router.get('/:id', UserC.getUserById);

// Đăng nhập & Đăng ký
router.post('/login', UserC.login);
router.post('/register', UserC.registerUser);


router.put('/:id', UserC.updateUser);

// Các thao tác khác
router.patch('/:id/role/:role', authen, UserC.changeRole);
router.patch('/password/:id', UserC.changePassword);
router.delete('/:id',authen, UserC.deleteUser);

module.exports = router;