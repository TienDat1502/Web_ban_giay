const mongoose = require('mongoose');
const Brand = require('./models/brand');
const Category = require('./models/category');
const Product = require('./models/product');

mongoose.connect("mongodb://localhost:27017/webgiay")
    .then(async () => {
        console.log("Connected to MongoDB for seeding...");

        // Clear existing data
        await Brand.deleteMany({});
        await Category.deleteMany({});
        await Product.deleteMany({});

        // Add Brands
        const brands = await Brand.insertMany([
            { name: "Nike" },
            { name: "Adidas" },
            { name: "Puma" },
            { name: "Mizuno" }
        ]);
        console.log("Added Brands");

        // Add Categories
        const categories = await Category.insertMany([
            { id: "fg", name: "Giày cỏ tự nhiên (FG)", image: "images/cat-fg.jpg" },
            { id: "tf", name: "Giày cỏ nhân tạo (TF)", image: "images/cat-tf.jpg" },
            { id: "ic", name: "Giày Futsal (IC)", image: "images/cat-ic.jpg" }
        ]);
        console.log("Added Categories");

        // Add Products
        const products = await Product.insertMany([
            {
                name: "Nike Mercurial Vapor 15 Club TF",
                price: 1500000,
                oldPrice: 1800000,
                sale_price: 1500000,
                badge: "-16%",
                category: "tf",
                brand: "Nike",
                status: "sale",
                image: "images/nike-mercurial.jpg",
                description: "Giày bóng đá sân cỏ nhân tạo siêu nhẹ, bám sân cực tốt."
            },
            {
                name: "Adidas X Crazyfast.3 TF",
                price: 1800000,
                oldPrice: 2000000,
                sale_price: 1800000,
                badge: "Mới",
                category: "tf",
                brand: "Adidas",
                status: "new",
                image: "images/adidas-x.jpg",
                description: "Giày tốc độ thế hệ mới của Adidas, dành cho sân cỏ nhân tạo."
            },
            {
                name: "Puma Future Match FG/AG",
                price: 2200000,
                oldPrice: 2500000,
                sale_price: 2200000,
                badge: "Hot",
                category: "fg",
                brand: "Puma",
                status: "hot",
                image: "images/puma-future.jpg",
                description: "Thiết kế độc đáo, hỗ trợ kiểm soát bóng tuyệt vời trên sân lớn."
            },
            {
                name: "Mizuno Morelia Neo III Pro TF",
                price: 2800000,
                oldPrice: 3000000,
                sale_price: 2800000,
                badge: "",
                category: "tf",
                brand: "Mizuno",
                status: "normal",
                image: "images/mizuno-neo.jpg",
                description: "Chất liệu da Kangaroo cao cấp, mang lại cảm giác bóng thật chân nhất."
            },
            {
                name: "Nike Tiempo Legend 10 Academy IC",
                price: 1600000,
                oldPrice: 1600000,
                sale_price: 1600000,
                badge: "Mới",
                category: "ic",
                brand: "Nike",
                status: "new",
                image: "images/nike-tiempo.jpg",
                description: "Phù hợp sân futsal trong nhà, êm ái và thoải mái."
            }
        ]);
        console.log("Added Products");

        console.log("Seeding successful!");
        process.exit();
    })
    .catch((err) => {
        console.error("Error seeding data:", err);
        process.exit(1);
    });
