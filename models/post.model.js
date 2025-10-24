const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  name: { type: mongoose.Schema.Types.ObjectId, ref: "User", require: true },
  post: { type: String, require: true },
  author: { type: String, require: true },
});

const Post = new mongoose.model("Post", postSchema);

module.exports = Post;
