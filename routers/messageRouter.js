const { Router } = require("express");
const messageRouter = Router();
// const path = require("path");
const {
  getMessageByIdController,
} = require("../controllers/messageController");

messageRouter.get("/:messageId", getMessageByIdController);

module.exports = messageRouter;
