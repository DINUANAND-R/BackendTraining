const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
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
            enum:["student","admin"]        
            
        },
        AssignedCourses:[
            {
        type:mongoose.Schema.Types.ObjectId,
        ref:'course'
            }
        ],
        AssignedBooks:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:'Book'
            }
        ]
    },
    {
        timestamps: true
    }
);

const studentModel = mongoose.model("student", studentSchema);
module.exports = studentModel;
