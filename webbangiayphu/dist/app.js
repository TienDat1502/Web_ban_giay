import { HomeController } from "./controllers/HomeController.js";
import { CategoryController } from "./controllers/CategoryController.js";
import { ProductDetailController } from "./controllers/ProductDetailController.js";
import { CartController } from "./controllers/CartController.js";
import { CheckoutController } from "./controllers/CheckoutController.js";
import { OrderSuccessController } from "./controllers/OrderSuccessController.js";
import { LoginController } from "./controllers/LoginController.js";
import { RegisterController } from "./controllers/RegisterController.js";
import { initNavbar } from "./controllers/SharedController.js";
import { OrderHistoryController } from "./controllers/OrderHistoryController.js";
const path = window.location.pathname;
// if (path.includes("index.html") || path === "/") {
//   new HomeController().init();
// } else if (path.includes("product-detail.html")) {
//   new ProductDetailController().init();
// } else if (path.includes("cart.html")) {
//   new CartController().init();
// } else if (path.includes("thanhtoan.html")) {
//   new CheckoutController().init();
// } else if (path.includes("category.html")) {
//   new CategoryController().init();
// } else if (path.includes("order-success.html")) {
//   new OrderSuccessController().init();
// }
// ─── ROUTE TABLE ────────────────────────────────────────────────────────────
// Key   = pathname (phải match chính xác với file HTML)
// Value = factory function trả về controller instance
const ROUTES = {
    "/": () => new HomeController(),
    "/index.html": () => new HomeController(),
    "/category.html": () => new CategoryController(),
    "/chitietsp.html": () => new ProductDetailController(),
    "/cart.html": () => new CartController(),
    "/thanhtoan.html": () => new CheckoutController(),
    "/order-success.html": () => new OrderSuccessController(),
    "/login.html": () => new LoginController(),
    "/register.html": () => new RegisterController(),
    "/logout.html": () => new LoginController(),
    "/admin.html": () => new LoginController(),
    "/order_history.html": () => new OrderHistoryController(),
};
// ─── BOOTSTRAP ──────────────────────────────────────────────────────────────
function bootstrap() {
    initNavbar();
    let path = window.location.pathname;
    if (path !== "/" && !path.endsWith(".html")) {
        path += ".html";
    }
    const factory = ROUTES[path];
    if (!factory) {
        console.warn(`[app.ts] Không có route cho "${path}" → fallback HomeController`);
    }
    const controller = factory ? factory() : new HomeController();
    controller.init();
}
// Chờ DOM ready rồi mới run
document.addEventListener("DOMContentLoaded", bootstrap);
//# sourceMappingURL=app.js.map