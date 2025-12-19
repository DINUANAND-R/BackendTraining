const express = require('express');
const app = express();
const cookieParser = require('cookie-parser')
const mongoose = require('mongoose');
const connectDB = require('./Connection/Connect');


app.use(express.json());

const studentRoute = require('./Routes/studentRoute');
const courseRoute = require('./Routes/courseRoute');
const adminRoute = require('./Routes/adminRoute');
const bookRouter = require('./Routes/bookRouter');

app.use(cookieParser())
app.use('/student', studentRoute);
app.use('/course', courseRoute);
app.use('/admin', adminRoute);
app.use('/book',bookRouter)
connectDB();

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
