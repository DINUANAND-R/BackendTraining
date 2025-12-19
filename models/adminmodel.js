const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
    {
        id: Number,
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            unique:true,
            required: true
        },
        password: {
            type: String,
            required: true,
        },
        dept: {
            type: String
        },
        age: {
            type: Number
        },
        role:{
            type: String,
            enum:["student","admin"]        //inside the role it only allows this two values and not other values  
        },

    },
    {
        timestamps: true
    }
);

const adminModel = mongoose.model("admin", adminSchema);

module.exports = adminModel;

