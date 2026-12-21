const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/product");

const products = [
    {
        name: "Smartphone Pro Max",
        category: "Mobile Tablets",
        price: 89999,
        rating: 4.5,
        reviews: 1200,
        image: "/uploads/assets/productMobile.png"
    },
    {
        name: "Wireless Headphones",
        category: "Headphones",
        price: 4999,
        rating: 4.5,
        reviews: 856,
        image: "/uploads/assets/wirelessheadphone.png"
    },
    {
        name: "Smart Watch Series 8",
        category: "Smart Watches",
        price: 6999,
        rating: 4.6,
        reviews: 723,
        image: "/uploads/assets/smartwatchnew.png"
    },
    {
        name: "Wireless Earbuds",
        category: "Earbuds",
        price: 2499,
        rating: 4.4,
        reviews: 927,
        image: "/uploads/assets/wirelessearbuds.png"
    },
    {
        name: "Gaming Headset",
        category: "Headphones",
        price: 3999,
        rating: 4.7,
        reviews: 640,
        image: "/uploads/assets/gamingheadset.png"
    },
    {
        name: "Mechanical Keyboard",
        category: "Gaming Accessories",
        price: 2999,
        rating: 4.6,
        reviews: 531,
        image: "/uploads/assets/lightkeyboard.png"
    },
    {
        name: 'Laptop Pro 14"',
        category: "Laptops",
        price: 65999,
        rating: 4.5,
        reviews: 712,
        image: "/uploads/assets/laptopproduct.png"
    },
    {
        name: "Bluetooth Speaker",
        category: "Speakers",
        price: 3499,
        rating: 4.4,
        reviews: 603,
        image: "/uploads/assets/bluetoothSpeakerwireless.png"
    },
    {
        name: "Premium Tablet",
        category: "Mobile Tablets",
        price: 24999,
        rating: 4.5,
        reviews: 430,
        image: "/uploads/assets/tabletphone.png"
    },
    {
        name: "Wireless Headset",
        category: "Headphones",
        price: 5999,
        rating: 4.6,
        reviews: 350,
        image: "/uploads/assets/headphonenormal.png"
    },
    {
        name: "Portable Speaker",
        category: "Speakers",
        price: 1999,
        rating: 4.3,
        reviews: 280,
        image: "/uploads/assets/bluetoothspeaker.png"
    },
    {
        name: "Smart Fitness Watch",
        category: "Smart Watches",
        price: 4499,
        rating: 4.5,
        reviews: 520,
        image: "/uploads/assets/fitnesswatch.png"
    }
];

const seedProducts = async () => {
    try {
        const mongoURI =
            process.env.MONGO_URL || process.env.MONGODB_URL;

        if (!mongoURI) {
            throw new Error("MongoDB URI not found in .env");
        }

        await mongoose.connect(mongoURI);

        console.log("MongoDB Connected");

        // Remove old products before inserting fresh products
        await Product.deleteMany({});

        console.log("Old products deleted");

        const result = await Product.insertMany(products);

        console.log(
            `${result.length} products inserted successfully!`
        );

    } catch (error) {
        console.error("Product Insertion Error:", error);

    } finally {
        await mongoose.disconnect();
    }
};

seedProducts();
