const mongoose = require("mongoose");

const likeCommentSchema = new mongoose.Schema({
  post: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
  like: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  comment: { type: String },
  commnetId: { type: mongoose.Schema.Types.ObjectId, ref: "LikeComment" },
  commenterId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  likeOrDeslike: { type: String, enum: ["like", "deslike", ""] },
  commentOnComment: { type: String },
});

const LikeComment = new mongoose.model("LikeComment", likeCommentSchema);

module.exports = LikeComment;
