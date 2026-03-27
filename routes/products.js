const express = require('express');
const { body } = require('express-validator');
const {
  getProducts,
  getAllProductsAdmin,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');

const router = express.Router();

const productValidation = [
  body('name').notEmpty().trim().withMessage('Name is required'),
  body('category')
    .isIn(['Cement', 'Steel', 'Finishing', 'Other'])
    .withMessage('Invalid category'),
  body('description').notEmpty().trim().withMessage('Description is required'),
];

// Public
router.get('/', getProducts);
router.get('/:id', getProductById);

// Admin-protected
router.get('/admin/all', protect, getAllProductsAdmin);
router.post('/', protect, productValidation, createProduct);
router.put('/:id', protect, productValidation, updateProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
