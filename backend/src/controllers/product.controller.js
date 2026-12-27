
const Product = require('../models/product.model');

// 1. Create Product (POST)
const createProduct = async (req, res) => {
    const { name, price, description } = req.body;

    const product = await Product.create({
        name,
        price,
        description
    });

    res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: product
    });
};

// 2. Get All Products (GET)
const getProducts = async (req, res) => {
    const products = await Product.find().lean();

    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
};

// 3. Get Product By ID (GET)
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id).lean();

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    res.status(200).json({
        success: true,
        data: product
    });
};

// 4. Update Complete Product (PUT)
const updateProduct = async (req, res) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        data: product
    });
};

// 5. Partially Update Product (PATCH)
const patchProduct = async (req, res) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        {
            new: true,
            runValidators: true
        }
    );

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Product partially updated successfully',
        data: product
    });
};

// 6. Delete Product (DELETE)
const deleteProduct = async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Product deleted successfully'
    });
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    patchProduct,
    deleteProduct
};
