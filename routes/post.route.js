const postController = require("../controllers/post.controller");
const { authMiddleware } = require("../middlewares/user.middleware");
const express = require("express");
const router = express.Router();

router.post("/postCreate", authMiddleware, postController.CreatePost);
router.post("/updatePost/:userId", authMiddleware, postController.updatePost);
router.delete("/deletePost/:postId", authMiddleware, postController.deletePost);

module.exports = router;
