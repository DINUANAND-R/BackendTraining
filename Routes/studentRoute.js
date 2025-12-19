
const express = require ("express");
const router = express.Router();     
const mongoose = require('mongoose');
const bcrypt = require('bcrypt')
const validator = require('validator')
const jwt = require('jsonwebtoken')
const studentModel = require('../models/studentmodel');


//auth Middleware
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



// signup route
router.post('/signup', async (req, res) => {
    try {
        console.log(req.body)
        const {name,email,password,dept,age,role} = req.body;
        if(!validator.isEmail(email)){
            return res.json("Invalid email")
        }
        const hashedpassword = await bcrypt.hash(password,10)
        const signupstudent = new studentModel({
            name,
            email,
            password : hashedpassword,
            dept,
            role,
            age
        });
        await signupstudent.save();
        res.json({ message: "Student registered Successfully", data: signupstudent });

    } catch (error) {
        res.json({ message: error.message });
    }
});

// login method
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await studentModel.findOne({email:email});
        if(user.role !== "student")
        {
            return res.json("Access Denied")
        }
        const verifypassword = await bcrypt.compare(password,user.password)
        console.log(verifypassword)
        if (verifypassword == false) {
            return res.json({ message: "Invalid credentials" });
        }
        //token generation
        const token = await jwt.sign({userid:user._id},"backend123")     //jwt.sign will generate a token (should pass a unique one userid or email)
        res.cookie("Token",token)                                         // sending cookies (to store token other than database)
        console.log(token)

        res.json({ message: "User Login Successfull", data: user });

    } catch (error) {
        res.json({ message: error.message });
    }
});


router.get('/get',auth, async (req, res) => {     //calling auth middleware secion in here
    try {

        const student = await studentModel.find();
        if (!student) {
            return res.json({ message: "No student Found" });
        }

        return res.json({ message: "Student Found", data: student });
    } catch (error) {
        res.send(error);
    }
});


router.get('/get/:id',auth, async (req, res) => {
    try {
        const {ids} = req.params;
        const student = await studentModel.findById(ids);
        res.json({ message: "student found", data: student });
    } catch (error) {
        res.json({ message: error.message });
    }
});

router.get('/replace/:id',auth, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, dept, age } = req.body;
        const updated = await studentModel.findById({ id, name, email, dept, age });
        res.json({ message: "student details updated Successfully", data: updated });
    } catch (error) {
        res.json({ message: error.message });
    }
});



router.delete("/delete/:id",auth, async (req, res) => {
    try {
        const { id } = req.params;
        const student = await studentModel.findById(id);
        if (!student) {
            return res.json({ message: "No student Found" });
        }
        const deleted = await studentModel.findOneAndDelete(id);
        res.json({ message: "student details deleted Successfully", data: deleted });
    } catch (error) {
        res.json({ message: error.message });
    }
});


router.get("/studentcourse/:SID", async (req, res) => {
    const { SID } = req.params;
    const data = await studentModel.findById(SID).populate("AssignedCourses");

    res.json({ data });
});


module.exports = router;

