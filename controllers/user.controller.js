const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const CreateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const findExistingUser = await User.findOne({ email });

    if (findExistingUser) {
      return res.status(400).json({ Message: "user already existed" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User({ name, email, password: hashedPassword });

    await newUser.save();
    return res.status(200).json({ Message: "user created Successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const getUser = await User.findOne({ email });

    if (!getUser) {
      return res.status(400).json({ message: "email is not valid" });
    }

    const verifyPassword = bcrypt.compare(password, getUser.password);

    if (!verifyPassword) {
      return res.status(500).json({ message: "invalid password" });
    }

    const generatejwt = jwt.sign({ _id: getUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res
      .status(200)
      .json({ Message: "user created Successfully", generatejwt });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const getUser = async (req, res) => {
  try {
    const user = req.user._id;

    const getUser = await User.findById(user).select("-password");

    return res.status(200).json(getUser);
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const GetUserById = async (req, res) => {
  try {
    const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({ message: "please provide userId" });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(400).json({ message: "invalid userId" });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const GetAllUser = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    if (!users) {
      return res.status(400).json({ message: "user not exists" });
    }

    return res.status(200).json(users);
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const DeleteUserById = async (req, res) => {
  try {
    const userId = req.params.user_id;

    await User.findByIdAndDelete(userId);

    return res.status(200).json({ message: "user deleted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

// Activate 1-month premium
const activatePremium = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const now = new Date();
    const oneMonthLater = new Date(now);
    oneMonthLater.setMonth(now.getMonth() + 1);

    user.isPremium = true;
    user.premiumStart = now;
    user.premiumEnd = oneMonthLater;
    await user.save();

    res.status(200).json({
      message: "Premium activated successfully for 1 month",
      premiumStart: user.premiumStart,
      premiumEnd: user.premiumEnd,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check premium status
const checkPremiumStatus = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    const now = new Date();
    if (user.isPremium && user.premiumEnd < now) {
      user.isPremium = false;
      await user.save();
    }

    res.status(200).json({
      isPremium: user.isPremium,
      premiumEnd: user.premiumEnd,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  CreateUser,
  getUser,
  GetUserById,
  GetAllUser,
  DeleteUserById,
  login,
  activatePremium,
  checkPremiumStatus,
};
