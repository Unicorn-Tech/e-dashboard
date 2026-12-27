
const { z } = require('zod');

// User registration validation
const registerUserSchema = z.object({
    name: z.string()
        .trim()
        .min(2, 'Name must contain at least 2 characters')
        .max(100, 'Name cannot exceed 100 characters'),

    email: z.string()
        .trim()
        .email('Please provide a valid email')
        .transform(value => value.toLowerCase()),

    password: z.string()
        .min(8, 'Password must contain at least 8 characters')
        .max(72, 'Password cannot exceed 72 characters')
}).strict();

// User login validation
const loginUserSchema = z.object({
    email: z.string()
        .trim()
        .email('Please provide a valid email')
        .transform(value => value.toLowerCase()),

    password: z.string()
        .min(1, 'Password is required')
}).strict();

module.exports = {
    registerUserSchema,
    loginUserSchema
};
