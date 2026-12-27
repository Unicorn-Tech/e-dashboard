const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const getUsers = async (req, res) => {

    const users = await User.find()
        .select('-password')
        .lean();

    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
};

const getUserById = async (req, res) => {

    const user = await User.findById(req.params.id)
        .select('-password')
        .lean();

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
};

const registerUser = async (req, res) => {

    // 1. Get validated data from request body
    const { name, email, password } = req.body;

    // 2. Check whether email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: 'Email is already registered'
        });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    // 5. Return safe response (never return password)
    res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        }
    });
};


module.exports = {
    getUsers,
    getUserById,
    registerUser
};