// src/models/User.ts

export type UserRole = "admin" | "user";

export class User {
    public _id?: string;
    public id?: string;
    public email?: string;
    public password?: string;
    public name: string;
    public role: UserRole;
    
    // --- THÊM 2 DÒNG NÀY ĐỂ HẾT LỖI ---
    public phone?: string;
    public address?: string;

    constructor(
        id: string | undefined, 
        email: string, 
        password: string, 
        name: string,   
        role: UserRole = "user",
        _id: string = "",
        phone: string = "",   // (Tùy chọn) Thêm vào constructor nếu cần new User()
        address: string = ""  // (Tùy chọn)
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