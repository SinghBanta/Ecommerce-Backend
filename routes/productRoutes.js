const express = require("express");

const router = express.Router();

const {
    getAllProducts
} = require("../controllers/products/productInfo");

// GET ALL PRODUCTS
router.get("/products", getAllProducts);

module.exports = router;