const express = require ("express");
const router = express.Router();     
const mongoose = require('mongoose');
const bcrypt = require('bcrypt')
const validator = require('validator')
const adminModel = require('../models/adminmodel');
const jwt = require('jsonwebtoken');
const studentModel = require("../models/studentmodel");


const auth = async(req,res,next)=>
{
    try
    {
        const { Token } = req.cookies;
        console.log("Token is :- ",Token);
        if(!Token) {
            return res.json("No token found")
        }
        const decoded = jwt.verify(Token,"backend123")       //decoding 
        const { userid } = decoded                            // accessing the user details after decoding
        const userdata = await studentModel.findById(userid)
        console.log(userdata)
        if(!userdata){
            return res.json("No user found")
        }
        next();                         // allowing to continue routing (to proceed to next proecess)
    }
    catch(error)   
    {
        res.json({ message: error.message });
    }
}

router.post('/signup', async (req, res) => {
    try {
        const {name,email,password,dept,age,role} = req.body;
        if(!validator.isEmail(email)){
            return res.json("Invalid email")
        }
        const hashedpassword = await bcrypt.hash(password,10)
        const signupadmin = new adminModel({
            name,
            email,
            password : hashedpassword,
            dept,
            role,
            age
        });
        await signupadmin.save();
        res.json({ message: "Admin registered Successfully", data:signupadmin});

    } catch (error) {
        res.json({ message: error.message });
    }
});


router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await adminModel.findOne({email:email});
        if(user.role !== "admin")
        {
            return res.json("Access Denied")
        }
        const verifypassword = await bcrypt.compare(password,user.password)
        console.log(verifypassword)
        if (verifypassword == false) {
            return res.json({ message: "Invalid credentials" });
        }
        const token = await jwt.sign({userid:user._id},"backend123")     //jwt.sign will generate a token (should pass a unique one userid or email)
        res.cookie("Token",token)                                         // sending cookies (to store token other than database)
        console.log(token)
        res.json({ message: "Admin Login Successful", data: user });
    } catch (error) {
        res.json({ message: error.message });
    }
});


router.patch("/assigncourse/:SID",async(req,res)=>{
    try{
        
        const {SID} = req.params;
        const{courseId} = req.body;
        const student = await studentModel.findById(SID);
        if(!student)
        {
            res.json("Student not found.")
        }
        console.log(courseId)
        const assign = await studentModel.findByIdAndUpdate(SID,{AssignedCourses:courseId})
        return res.status(201).json(assign);
    }
    catch(err) {
        console.log(err.message);
    }
})

router.patch("/assignbook/:SID",async(req,res)=>{
    try{
        const {SID}= req.params;
        const {bookId} = req.body;
        const student =await studentModel.findById(SID);
        if(!student)
        {
          return  res.json("Student not found.")
        }
        console.log(bookId)
        const assign = await studentModel.findByIdAndUpdate(SID,{Assignedbooks:bookId})
        return res.status(201).json(assign);
    }
    catch(err)
    {
        console.log(err)
    }
})


module.exports = router;