const express = require('express')             
const app = express()    
const mongoose = require('mongoose')

async function connectDB() {
    await mongoose.connect('mongodb://localhost:27017/BackendTech')
    .then(() => {
            console.log('MongoDB Connected');
    })
    .catch((err) => {
        console.error(err);
    });
}



module.exports = connectDB;