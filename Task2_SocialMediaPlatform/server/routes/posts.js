const express = require("express");
const router = express.Router();
console.log("Posts routes loaded");
const Post = require("../models/Post");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../config/multer");

console.log(Post);

// Create Post
router.post("/", authMiddleware, upload.single("image"), async (req, res) => {

    try {
        
        console.log("Body:", req.body);
        console.log("File:", req.file);

        const { user, content } = req.body;

        const image = req.file ? `/uploads/${req.file.filename}` : "";

        const post = new Post({
            user,
            content,
            image
        });

        await post.save();

        res.status(201).json({
            message: "Post Created Successfully",
            post
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Get All Posts
router.get("/", async (req, res) => {

    try {

        const posts = await Post.find().sort({ createdAt: -1 });

        const updatedPosts = await Promise.all(

            posts.map(async (post) => {

                const user = await User.findOne({
                    username: post.user
                });

                return {
                    ...post._doc,
                    profilePic: user ? user.profilePic : ""
                };

            })

        );

        res.json(updatedPosts);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Like Post
router.put("/like/:id", authMiddleware, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        post.likes += 1;
        await post.save();

        res.json({
            message: "Post liked successfully",
            likes: post.likes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Add Comment
router.put("/comment/:id", authMiddleware, async (req, res) => {
    
    try {
        const { text } = req.body;

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        post.comments.push({ text });

        await post.save();

        res.json({
            message: "Comment added successfully",
            comments: post.comments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Edit Post
router.put("/edit/:id", authMiddleware, async (req, res) => {

    try {

        const { content } = req.body;

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.user !== req.user.username) {
            return res.status(403).json({
                message: "You can only edit your own posts."
            });
        }

        post.content = content;

        await post.save();

        res.json({
            message: "Post updated successfully",
            post
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

});

// Delete Post
router.delete("/:id", authMiddleware, async (req, res) => {
    try {

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.user !== req.user.username) {
            return res.status(403).json({
                message: "You can only delete your own posts."
            });
        }

        await Post.findByIdAndDelete(req.params.id);

        res.json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;