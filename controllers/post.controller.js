const Post = require("../models/post.model");
const User = require("../models/user.model");
const express = require("express");
const router = express.Router();

const CreatePost = async (req, res) => {
  try {
    const userId = req.user._id;
    const { post } = req.body;

    if (!post) {
      return res.status(400).json({ message: "content is not valid" });
    }

    const newPost = new Post({
      post: post,
      author: userId,
    });

    await newPost.save();

    return res.status(200).json({ message: "new post created successfully" });
  } catch (error) {
    return res.status(500).json({ message: "internal server error" });
  }
};

const updatePost = async (req, res) => {
  try {
    const userId = req.user._id;
    const postId = req.params.postId;
    const { content } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "invalid userId" });
    }

    if (!postId) {
      return res.status(400).json({ message: "please provide postId" });
    }

    if (!content) {
      return res.status(400).json({ message: "please provide a post" });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "You are not allowed to edit this post" });
    }

    post.post = content;

    return res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const deletePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user._id;

    if (!postId) {
      return res.status(400).json({ message: "please eneter postId" });
    }

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(400).json({ message: "postId is not valid" });
    }

    if (post.author.toString() !== userId.toString()) {
      return res
        .status(400)
        .json({ message: "you are valid person for delete this post" });
    }

    const deletePost = await Post.findByIdAndDelete(post);

    return res.status(200).json({ message: "delete post successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

module.exports = { CreatePost, updatePost, deletePost };
