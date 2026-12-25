const express = require('express');
const mongoose = require('mongoose');
const app = express();


const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/e-dashboard');
        const productSchema = new mongoose.Schema({
            name: String,
            email: String,
            password: String
        });
        const Product = mongoose.model('Product', productSchema);
        const data = await Product.find();
        console.warn(data);
        console.log('MongoDB connected');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
}

// 2. Actually call the function to connect!
connectDB();
const server = app.listen(5000,()=>{
    console.log('Server is running on port 5000');
});

server.on('error',(err)=>{
    console.error('Server error:', err);
});