const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const getProfile = require('../controllers/user/getProfile');

router.get('/profile', authMiddleware, getProfile);

module.exports = router;