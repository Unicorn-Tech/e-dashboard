
const express = require('express');
const router = express.Router();

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    patchProduct,
    deleteProduct
} = require('../controllers/product.controller');

const validate = require('../middlewares/validate.middleware');
const {
    createProductSchema
} = require('../validators/product.validator');
// Create
router.post('/',validate(createProductSchema), createProduct);

// Read
router.get('/', getProducts);
router.get('/:id', getProductById);

// Update
router.put('/:id', updateProduct);
router.patch('/:id', patchProduct);

// Delete
router.delete('/:id', deleteProduct);

module.exports = router;
