// js/data.js
const allProducts = [
    // --- NIKE SECTION ---
    { id: 1, img: "image/nike1.jpg", badge: "Mới", title: "Nike Mercurial Vapor 15 Elite FG", price: 5500000, oldPrice: 6000000, brand: "nike", category: "fg", status: "new" },
    { id: 2, img: "image/nike2.jpg", badge: "Hot", title: "Nike Phantom Luna II TF", price: 2850000, oldPrice: 3200000, brand: "nike", category: "tf", status: "hot" },
    { id: 3, img: "image/nike3.jpg", badge: "-15%", title: "Nike Tiempo Legend 10 IC", price: 2100000, oldPrice: 2500000, brand: "nike", category: "ic", status: "sale" },
    { id: 4, img: "image/nike4.jpg", badge: null, title: "Nike Air Zoom Mercurial TF", price: 2450000, oldPrice: null, brand: "nike", category: "tf", status: "new" },
    { id: 5, img: "image/nike5.jpg", badge: "Mới", title: "Nike Streetgato Futsal", price: 1850000, oldPrice: 2100000, brand: "nike", category: "ic", status: "new" },

    // --- ADIDAS SECTION ---
    { id: 6, img: "image/adidas1.jpg", badge: "Mới", title: "Adidas Predator Elite FG", price: 5200000, oldPrice: 5800000, brand: "adidas", category: "fg", status: "new" },
    { id: 7, img: "image/adidas2.jpg", badge: "Hot", title: "Adidas X Crazyfast .1 TF", price: 3100000, oldPrice: 3500000, brand: "adidas", category: "tf", status: "hot" },
    { id: 8, img: "image/adidas3.jpeg", badge: "-20%", title: "Adidas Copa Pure 2 TF", price: 1950000, oldPrice: 2400000, brand: "adidas", category: "tf", status: "sale" },
    { id: 9, img: "image/adidas4.jpg", badge: null, title: "Adidas F50 League IC", price: 2200000, oldPrice: null, brand: "adidas", category: "ic", status: "new" },

    // --- PUMA SECTION ---
    { id: 10, img: "image/puma1.jpg", badge: "Hot", title: "Puma Future Ultimate FG", price: 4800000, oldPrice: 5200000, brand: "puma", category: "fg", status: "hot" },
    { id: 11, img: "image/puma2.jpg", badge: "Mới", title: "Puma Ultra Match TF", price: 1750000, oldPrice: 1950000, brand: "puma", category: "tf", status: "new" },
    { id: 12, img: "image/puma3.jpg", badge: "-10%", title: "Puma King Pro IC", price: 2100000, oldPrice: 2300000, brand: "puma", category: "ic", status: "sale" },

    // --- MIZUNO SECTION ---
    { id: 13, img: "image/mizuno1.jpg", badge: "Japan", title: "Mizuno Morelia Neo IV Beta FG", price: 5900000, oldPrice: 6500000, brand: "mizuno", category: "fg", status: "new" },
    { id: 14, img: "image/mizuno2.jpg", badge: "Mới", title: "Mizuno Morelia Sala Elite TF", price: 3200000, oldPrice: null, brand: "mizuno", category: "tf", status: "new" },
    { id: 15, img: "image/mizuno3.jpg", badge: "Hot", title: "Mizuno Rebula Cup Elite IC", price: 2950000, oldPrice: 3400000, brand: "mizuno", category: "ic", status: "hot" },
    { id: 16, img: "image/mizuno11.jpg", badge: "Limited", title: "Mizuno Alpha Japan FG", price: 6200000, oldPrice: 6800000, brand: "mizuno", category: "fg", status: "new" },

    // --- ACCESSORIES ---
    { id: 17, img: "image/tat-bong-da.jpg", badge: "Bán chạy", title: "Tất chống trượt DATTEDE Pro", price: 55000, oldPrice: 85000, brand: "nms", category: "accessories", status: "hot" }
];

// Dữ liệu hiển thị trang chủ
const newArrivals = allProducts.filter(p => p.status === "new").slice(0, 4);
const youAreLooking = allProducts.filter(p => p.status === "hot").slice(0, 4);

// Danh mục
const categories = [
    { id: 'fg', icon: "fa-seedling", color: "#27ae60", title: "Sân Cỏ Tự Nhiên" },
    { id: 'tf', icon: "fa-th", color: "#2980b9", title: "Sân Cỏ Nhân Tạo" },
    { id: 'ic', icon: "fa-running", color: "#e67e22", title: "Sân Trong Nhà" },
    { id: 'accessories', icon: "fa-socks", color: "#8e44ad", title: "Phụ Kiện Đá Banh" }
];

// Brand logos (Đúng đường dẫn ảnh của bạn)
const brands = [
    "image/logonike.png",
    "image/logoadidas.jpg",
    "image/Mizuno_logo.jpg",
    "image/logo1.png"
];