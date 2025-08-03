const { Router } = require("express");
const indexRouter = Router();
const path = require("path");

let nextId = 1;
const messages = [
  {
    messageId: nextId++,
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    messageId: nextId++,
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
  {
    messageId: nextId++,
    text: "Sup g!",
    user: "Lolli",
    added: new Date(),
  },
];

const links = [
  { href: "/", text: "Home" },
  { href: "new", text: "New Message" },
];

indexRouter.get("/", (req, res) => {
  //   res.sendFile(path.join(__dirname, "../public/index.html"));
  res.render("index", { title: "Mini Messageboard", messages, links });
});

indexRouter.get("/new", (req, res) => {
  res.render("form", { links });
});

indexRouter.post("/new", (req, res) => {
  console.log(req.body);
  messages.push({
    messageId: nextId++,
    text: req.body.message_input,
    user: req.body.author_input,
    added: new Date(),
  });
  res.redirect("/");
});

function getMessageById(id) {
  return messages.find((msg) => msg.messageId === id);
}

module.exports = { indexRouter, messages, getMessageById };
