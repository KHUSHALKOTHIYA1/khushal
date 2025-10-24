const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middlewares/user.middleware");
const requestController = require("../controllers/request.controller");

router.post(
  "/sendConnectionRequest/:userId",
  authMiddleware,
  requestController.sendConnectionRequest
);
router.post(
  "/acceptConnectionRequest/:userId/:status",
  authMiddleware,
  requestController.acceptConnectionRequest
);
router.get("/getAllFreinds", authMiddleware, requestController.getAllFreinds);

module.exports = router;
