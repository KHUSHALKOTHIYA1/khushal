const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, require: true },
  name: { type: String, require: true },
  password: { type: String, require: true },
  isPremium: { type: Boolean, default: false },
  premiumStart: Date,
  premiumEnd: Date,
});

const User = new mongoose.model("User", userSchema);

module.exports = User;
