const express = require('express');
const router = express.Router();
const { getProducts, getProductById, getCategories } = require('../controllers/productController');

router.get('/', getProducts);
router.get('/categories/all', getCategories);
router.get('/:identifier', getProductById);

module.exports = router;