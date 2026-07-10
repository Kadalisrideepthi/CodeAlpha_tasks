const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
//login api
const jwt = require("jsonwebtoken");
const router = express.Router();
console.log("Auth routes loaded");

// Register
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User Registered Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// Login
router.post("/login", async (req, res) => {
    console.log("Login API called");
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        
        const token = jwt.sign(
            {
                id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
    );
    console.log("Signing Secret:", process.env.JWT_SECRET);

        res.status(200).json({
             message: "Login Successful",
             token,
             username: user.username,
             email: user.email
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
    
});

module.exports = router;