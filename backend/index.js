const express = require('express');
require('./db/config');
const app = express();



const server = app.listen(5000,()=>{
    console.log('Server is running on port 5000');
});

server.on('error',(err)=>{
    console.error('Server error:', err);
});