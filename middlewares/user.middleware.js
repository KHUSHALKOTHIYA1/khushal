const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers["authorization"].split(" ")[1];

    if (!token) {
      return res.status(400).json({ Message: "token should be exist" });
    }

    const decode = await jwt.verify(token, process.env.JWT_SECRET);

    req.user = decode;

    next();
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "invalid token" }, error.Message);
  }
};

module.exports = { authMiddleware };
