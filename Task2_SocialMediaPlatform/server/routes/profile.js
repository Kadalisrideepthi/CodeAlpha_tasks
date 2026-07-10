const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../config/multer");

// Get Profile
router.get("/", authMiddleware, async (req, res) => {

    const user = await User.findById(req.user.id).select("-password");

    res.json(user);

});

// Update Profile
router.put(
    "/",
    authMiddleware,
    upload.single("profilePic"),
    async (req, res) => {

        try {

            const user = await User.findById(req.user.id);

            user.bio = req.body.bio || "";
            user.location = req.body.location || "";
            user.website = req.body.website || "";

            if (req.file) {

                user.profilePic = `/uploads/${req.file.filename}`;

            }

            await user.save();

            res.json(user);

        } catch (err) {

            res.status(500).json({
                message: err.message
            });

        }

    }
);

module.exports = router;