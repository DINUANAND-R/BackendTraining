const express = require('express');
const router = express.Router();
const mongoose = require("mongoose");
const Book = require('../models/bookmodule')


router.get('/books', async (req, res) => {
    const books = await Book.find();
    res.json(books);
});


router.post('/add', async (req, res) => {
    const { title, author } = req.body;

    const id = await Book.countDocuments() + 1;

    if (!title || !author) {
        return res.status(400).json({ message: "Title and Author are required" });
    }

    const newBook = new Book({ id,title, author });
    await newBook.save();

    res.status(201).json(newBook);
});

router.delete('/books/delete/:id', async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ message: "id is required." });
    }

    const deleted = await Book.deleteOne({ id });

    if (deleted.deletedCount === 0) {
        return res.status(404).json({ message: "Book not found." });
    }

    res.json({ message: "Book deleted successfully." });
});

router.put("/books/replace/:id",async (req,res)=>{
    try{
        const {id} = req.params;
        const {author} = req.body;
        if (!author)
             {
                 return res.status(400).json({ message: "author is required." });
            }
        if(!id){
            return res.status(400).json({message: "id is required. "});
        }
        const replaced = await Book.findOneAndUpdate({id},{$set:{author:author}},{new:true})

    if(!replaced)
        {
            return res.status(400).json({message:"con't replace."});
        }
        return res.status(200).json(replaced)


    }
    catch(err)
    {
        console.log(err)   
    }
})

module.exports = router;
