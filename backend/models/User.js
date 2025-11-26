import mongoose from "mongoose";

const User = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password:{
        type: String,
        required: true
    }
});

const Users = mongoose.model('User', User);
export default Users;