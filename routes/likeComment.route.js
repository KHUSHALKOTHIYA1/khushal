const express = require("express");
const router = express.Router();
const LikeComment = require("../controllers/likeComment.controller");
const { authMiddleware } = require("../middlewares/user.middleware");

router.post("/likeOnPost/:postId", authMiddleware, LikeComment.likeOnPost);
router.post(
  "/commentOnPost/:postId",
  authMiddleware,
  LikeComment.CommentOnPost
);
router.post(
  "/likeOnComment/:commentId",
  authMiddleware,
  LikeComment.likeOnComment
);
router.get("/getFromPost/:postId", authMiddleware, LikeComment.getFromPost);
router.post(
  "/CommentOnComment/:commentId",
  authMiddleware,
  LikeComment.CommentOnComment
);

module.exports = router;
