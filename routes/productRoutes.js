const express = require("express");
const router = express.Router();

const {
    getAllProducts,
    getProductById
} = require("../controllers/products/productInfo");

// Get all products
router.get("/", getAllProducts);

// Get single product
router.get("/:id", getProductById);

module.exports = router;