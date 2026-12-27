const errorHandler = (err, req, res, next) => {

    console.error({
        message: err.message,
        stack: err.stack,
        path: req.originalUrl,
        method: req.method
    });

    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    // Invalid MongoDB ObjectId
    if (err.name === 'CastError') {
        statusCode = 400;
        message = 'Invalid resource ID';
    }

    // MongoDB duplicate key
    if (err.code === 11000) {
        statusCode = 409;
        message = 'Duplicate value already exists';
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = 'Validation failed';
    }

    res.status(statusCode).json({
        success: false,
        message:
            process.env.NODE_ENV === 'production' && statusCode === 500
                ? 'Internal Server Error'
                : message
    });
};

module.exports = errorHandler;