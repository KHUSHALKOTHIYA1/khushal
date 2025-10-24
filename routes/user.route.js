const userController = require("../controllers/user.controller");
const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middlewares/user.middleware");

router.post("/CreateUser", userController.CreateUser);
router.post("/login", userController.login);
router.get("/getUser", authMiddleware, userController.getUser);
router.get("/GetUserById/:userId", authMiddleware, userController.GetUserById);
router.get("/GetAllUser", authMiddleware, userController.GetAllUser);
router.delete(
  "/DeleteUserById/:user_id",
  authMiddleware,
  userController.DeleteUserById
);
router.post("/activate", authMiddleware, userController.activatePremium);
router.get("/status", authMiddleware, userController.checkPremiumStatus);

module.exports = router;
