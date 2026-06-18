const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema ({
    FirstName:{
        type:String,
        require:[true, 'Please enter your first name']
    },
    LastName:{
        type:String,
        require:[true, 'Please enter your last name.']
    },
    Email:{
        type:String,
        unique:true,
        require:[true, 'Please enter your Email.']
    },
    Password:{
        type:String,
        require:[true, 'Please enter a string password.'],
        maxLength:[8, 'The password must be 8 characters.']
    },
    Image:{
        type:String
    }
})

const userModel = mongoose.model('userModel', userSchema);
module.exports = userModel;
