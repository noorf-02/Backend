const userModel = require('../MODELS/user');

const createUser = async (req,res)=>{
    try{
        const { FirstName, LastName, Email, Password, Image } = req.body;
    const createdUser = await userModel.create({FirstName:FirstName, LastName:LastName, Email:Email, Password:Password, Image:Image});
    res.send(createdUser);
    } catch (err) {
        console.log(err)
        res.status(500).send(err.message)
    }
}

const getUsers = async (req,res)=>{
    const data = await userModel.find({});
    res.send(data);
}

module.exports = { createUser, getUsers }