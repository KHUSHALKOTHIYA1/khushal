const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
  status: {
    type: "String",
    enum: ["accepted", "rejected"],
  },
});

const Request = new mongoose.model("Request", requestSchema);

module.exports = Request;
