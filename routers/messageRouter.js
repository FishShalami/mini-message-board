const { Router } = require("express");
const messageRouter = Router();
// const path = require("path");
const {
  getMessageByIdController,
} = require("../controllers/messageController");

// messageRouter.get("/", (req, res) => {
//   res.redirect("http://localhost:3001/");
// });

messageRouter.get("/:messageId", getMessageByIdController);

module.exports = messageRouter;
