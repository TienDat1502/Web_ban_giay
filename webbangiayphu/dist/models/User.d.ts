export type UserRole = "admin" | "user";
export declare class User {
    _id?: string;
    id?: string;
    email?: string;
    password?: string;
    name: string;
    role: UserRole;
    phone?: string;
    address?: string;
    constructor(id: string | undefined, email: string, password: string, name: string, role?: UserRole, _id?: string, phone?: string, // (Tùy chọn) Thêm vào constructor nếu cần new User()
    address?: string);
}
//# sourceMappingURL=User.d.ts.map