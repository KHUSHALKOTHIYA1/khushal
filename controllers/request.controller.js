const Request = require("../models/request.model");

const sendConnectionRequest = async (req, res) => {
  try {
    const userId = req.params.userId;
    const logdInUser = req.user._id;

    if (!userId) {
      return res.status(400).json({ Message: "please provide userId" });
    }

    if (logdInUser === userId) {
      return res.status({ Message: "you not send request your self" });
    }

    const alreadyFreind = await Request.findOne({
      $or: [{ senderId: userId }, { receiverId: userId }],
    });

    if (alreadyFreind) {
      return res.status(400).json({ Message: "already existing connection" });
    }

    const newConnectionRequest = await Request({
      senderId: logdInUser,
      receiverId: userId,
    });

    await newConnectionRequest.save();

    return res.status(200).json({
      Message: "send connection request successfully",
      newConnectionRequest,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const acceptConnectionRequest = async (req, res) => {
  try {
    const userId = req.user._id;
    const connectionId = req.params.userId;
    const status = req.params.status;

    const allowedFields = ["accepted", "rejected"];

    if (!allowedFields.includes(status)) {
      return res.status(400).json({ message: "invalid status" });
    }

    const acceptConnectionRequest = await Request.findOne({
      receiverId: userId,
    });

    if (!acceptConnectionRequest) {
      return res.status(400).json({ Message: "invalid connection request" });
    }

    if (acceptConnectionRequest.status === "freinds") {
      return res.status(400).json({ message: "you are already freinds" });
    }

    const editRequest = await Request.findByIdAndUpdate(
      connectionId,
      {
        status: status,
      },
      { new: true }
    );

    const newUpdate = await Request.findByIdAndUpdate(
      connectionId,
      {
        status: "freinds",
      },
      { new: true }
    );

    return res.status(200).json({ Message: "request accepted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

const getAllFreinds = async (req, res) => {
  try {
    const user = req.user._id;

    const getAllFreinds = await Request.findOne({
      $or: [
        { senderId: user, status: "freinds" },
        { receiverId: user, status: "freinds" },
      ],
    }).select("-__v");

    return res.status(200).json({ message: "get all freinds", getAllFreinds });
  } catch (error) {
    return res
      .status(500)
      .json({ Message: "internal server error" }, error.Message);
  }
};

module.exports = {
  sendConnectionRequest,
  acceptConnectionRequest,
  getAllFreinds,
};
