const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const pinoHttp = require('pino-http');

const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');

const notFound = require('./middlewares/not-found.middleware');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Security headers
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN
        ? process.env.CORS_ORIGIN.split(',')
        : [],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true
}));

// Request logging
app.use(pinoHttp());

// Request body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false
});

app.use('/api', limiter);

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Application is running'
    });
});

// Database readiness check
app.get('/ready', (req, res) => {
    const isConnected = require('mongoose').connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        success: isConnected,
        database: isConnected ? 'connected' : 'disconnected'
    });
});

// API routes
app.use('/api/products', productRoutes);
app.use('/api/register', userRoutes);
// Handle unknown routes
app.use(notFound);

// Centralized error handling
app.use(errorHandler);

module.exports = app;


