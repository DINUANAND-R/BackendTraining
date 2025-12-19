const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const courseModel = require("../models/coursemodel");


router.get('/get', async (req, res) => {
    try {
        const course = await courseModel.find();
        if (!course) {
            return res.json({message:"No course Found"});
        }
        return res.json({message:"Course Found",data:course});
    } catch (error) {
        res.json({message:error.message});
    }
});


router.get('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const course = await courseModel.findById(id);

        if (!course) {
            return res.json({message:"No course Found"});
        }

        res.json({message:"Course Found", data:course});
    } catch (error) {
        res.json({message:error.message});
    }
});


router.post('/add', async (req, res) => {
    try {
        const {name} = req.body;

        const newCourse = new courseModel({
            name
        });

        await newCourse.save();
        res.json({message:"Course added Successfully",data:newCourse});

    } catch (error) {
        res.json({message: error.message});
    }
});


router.delete('/delete/:id', async (req, res) => {
    try {
        const {id} = req.params;

        const course = await courseModel.findById(id);
        if (!course) {
            return res.json({message:"No course Found"});
        }

        const deleted = await courseModel.findByIdAndDelete(id);
        res.json({message:"Course deleted Successfully",data:deleted});

    } catch (error) {
        res.json({message:error.message});
    }
});

router.get('/replace/:id',async(req,res)=>
{
    try{
        const{id} = req.params;
        const {name} = req.body
        const updated = await courseModel.findById({name})
        res.json({message:"Course updated Successfully",data:updated})
    }catch(error){
        res.json({message:error.message})
    }
})


module.exports = router;
