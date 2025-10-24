require("dotenv").config();
const express = require("express");
const connectDB = require("./utils/db");
const userRoute = require("./routes/user.route");
const requestRoute = require("./routes/request.route");
const postRoute = require("./routes/post.route");
const likeComment = require("./routes/likeComment.route");
const payment = require("./routes/subscription.route");

const app = express();

const PORT = process.env.PORT || 5000;
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/user", userRoute);
app.use("/request", requestRoute);
app.use("/post", postRoute);
app.use("/LikeComment", likeComment);
app.use("/payment", payment);

app.listen(PORT, () => {
  console.log("server is running");
});
