const { getMessageById } = require("../routers/indexRouter");

const links = [
  { href: "/", text: "Home" },
  { href: "new", text: "New Message" },
];

const getMessageByIdController = async (req, res) => {
  const { messageId } = req.params;

  const message = getMessageById(Number(messageId));

  if (!message) {
    return res.status(404).send("Message not found");
  }

  res.render("message", { message, links });
};

module.exports = { getMessageByIdController };
