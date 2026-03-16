// src/models/User.ts
export class User {
    constructor(id, email, password, name, role = "user", _id = "", phone = "", // (Tùy chọn) Thêm vào constructor nếu cần new User()
    address = "" // (Tùy chọn)
    ) {
        this.id = id || _id; // Ưu tiên lấy id hoặc _id
        this.email = email;
        this.password = password;
        this.name = name;
        this.role = role;
        this._id = _id;
        // Gán giá trị
        this.phone = phone;
        this.address = address;
    }
}
//# sourceMappingURL=User.js.map