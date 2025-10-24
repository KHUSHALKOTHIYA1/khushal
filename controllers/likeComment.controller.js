const likeComment = require("../models/likeComment.model");
const Post = require("../models/post.model");

const likeOnPost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user._id;

    if (!postId) {
      return res.status(400).json({ Message: "invalid postId" });
    }

    const findPost = await Post.findById(postId);

    if (!findPost) {
      return res.status(400).json({ message: "invalid post id" });
    }

    const checkExistinglike = await likeComment.findOne({
      post: postId,
      like: userId,
    });

    if (checkExistinglike) {
      return res.status(400).json({ message: "like already exists" });
    }

    const newLike = new likeComment({ post: postId, like: userId });

    await newLike.save();

    return res.status(200).json({ Message: "like created successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const CommentOnPost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const { comment } = req.body;

    const findPost = await Post.findById(postId);

    if (!findPost) {
      return res.status(400).json({ message: "invalid postId" });
    }

    const newComment = new likeComment({ post: postId, comment: comment });

    await newComment.save();

    return res.status(200).json({ message: "comment created successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const likeOnComment = async (req, res) => {
  try {
    const commenterId = req.user._id;
    const commentId = req.params.commentId;
    const { status } = req.body;

    const allowedFields = ["like", "deslike", ""];

    if (!allowedFields.includes(status)) {
      return res.status(400).json({ message: "invalid Fields" });
    }

    if (!commentId) {
      return res.status(400).json({ message: "invalid commentId" });
    }

    const findCommentId = await likeComment.findById(commentId);

    if (!findCommentId) {
      return res.status(400).json({ message: "invalid commnet" });
    }

    const makeNewStatus = new likeComment({
      commnetId: commentId,
      commenterId: commenterId,
      likeOrDeslike: status,
    });

    await makeNewStatus.save();

    return res.status(200).json({ message: "liked a comment successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const getFromPost = async (req, res) => {
  try {
    const postId = req.params.postId;

    if (!postId) {
      return res.status(400).json({ message: "please provide postId" });
    }

    const getPost = await likeComment.find({ post: postId });

    if (!getPost) {
      return res.status(500).json({ message: "please provide valid post" });
    }

    return res.status(200).json(getPost);
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const CommentOnComment = async (req, res) => {
  try {
    const commenterId = req.user._id;
    const { commentOnCommnet } = req.body;
    const commentId = req.params.commentId;

    if (!commentId) {
      return res.status(400).json({ message: "please provide comment id" });
    }

    if (!commentOnCommnet) {
      return res
        .status(400)
        .json({ message: "please provide a valid comment" });
    }

    const findComment = await likeComment.findById(commentId);

    if (!findComment) {
      return res
        .status(400)
        .json({ message: "please provide valid commentId" });
    }

    const newCommentOnComment = new likeComment({
      commnetId: commentId,
      commenterId: commenterId,
      commentOnComment: commentOnCommnet,
    });

    await newCommentOnComment.save();

    return res
      .status(200)
      .json({ message: "comment On Comment is created successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

module.exports = {
  likeOnPost,
  CommentOnPost,
  getFromPost,
  CommentOnComment,
  likeOnComment,
};
