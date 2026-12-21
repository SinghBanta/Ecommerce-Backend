const express = require("express");
const multer = require("multer");


const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/assets"));
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    }
});

router.post("/", upload.single("image"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: "Please upload an image"
        });
    }

    res.status(200).json({
        message: "Image uploaded successfully",
        image: `/uploads/${req.file.filename}`
    });
});

module.exports = router;