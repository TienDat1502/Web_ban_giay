// middleware/authen.js
const jwt = require('jsonwebtoken');

const authen = async (req, res, next) => {
    try {
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            const token = req.headers.authorization.split(' ')[1];
            if (!token) {
                return res.status(401).json({ error: "Token missing" });
            }
            const data = jwt.verify(token, 'dat');
            req.user = data.user;
            next(); // Cho phép đi tiếp
        } else {
            // QUAN TRỌNG: Nếu không có token, phải báo lỗi ngay để Server không bị treo
            return res.status(401).json({ error: "Unauthorized: No token provided" });
        }
    } catch (error) {
        return res.status(401).json({ error: error.message });
    }
}

module.exports = authen;