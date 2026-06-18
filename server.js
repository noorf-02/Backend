const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const port = process.env.PORT;
const connectDB = require('./CONNECTION DB/connect');
const userModel = require('./MODELS/user');
const userRouter = require('./ROUTES/user')


connectDB();

app.use(express.json());
app.use('/', userRouter);

app.all('/*path', (req,res)=>{
    res.send('This path does not exist!')
});

app.get('/', (req,res)=>{
    res.send('This is the homepage!')
});

app.listen(port, ()=>{
    console.log(`The app is running on ${port}`)
});