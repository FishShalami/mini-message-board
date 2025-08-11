const db = require("../db/queries");

const links = [
  { href: "/", text: "Home" },
  { href: "new", text: "New Message" },
];

const getMessageByIdController = async (req, res, next) => {
  try {
    const { messageId } = req.params;
    const message = await db.getMessageById(Number(messageId));

    if (!message) {
      return res.status(404).send("Message not found");
    }

    res.render("message", { message, links });
  } catch (err) {
    next(err);
  }
};

module.exports = { getMessageByIdController };
