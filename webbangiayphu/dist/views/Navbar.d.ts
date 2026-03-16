import type { User } from "../models/User.js";
export declare class NavbarView {
    /**
     * Render phần tài khoản ở góc trên bên phải (khớp với .header-top-right)
     */
    renderUserAccount(user: User | false): string;
    /**
     * Render danh sách menu chính (khớp với .nav-list)
     */
    renderNavList(): string;
}
//# sourceMappingURL=Navbar.d.ts.map