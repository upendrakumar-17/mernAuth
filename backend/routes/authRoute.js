import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.post("/register", async(req, res) => {
    try{
        //extract name, email, password from request body
        const{ name, email, password}= req.body;

        //1st step is to check if user exist in db or not.
        const existUser = await User.findOne({email});

        //if user exist
        if(existUser){
            return res.status(400).json({ message: "User already exists. Can't register twice." });
        }

        //if user not exist then create newuser
        const newUser = new User({
            name,
            email,
            password,
        });


        
        //saving user in db
        await newUser.save();
        const userObj = newUser.toObject();
        res.status(201).json({ 
            user: userObj,
            message: "User registered successfully" 
        });

    } catch(error){
        console.error(error);
        res.status(500).json("Internal Server Error occured While registering the user.")
    }
});

router.post("/login", async(req, res) => {
    try{
        //extract email, password from request body for login the user
        const{email, password} = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found, invalid email." });
        }

        // Check password
        if (user.password !== password) {
            return res.status(400).json({ 
                message: "Incorrect password" 
            });
        }

        const userObj = user.toObject();

        res.status(200).json({
            user: userObj,
            message: "Login successful" 
        });

    } catch(error){
        console.error(error);
        return res.status(400).json({ message: "Internal server error, while login."})
    }
})

export default router;