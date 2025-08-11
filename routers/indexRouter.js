const { Router } = require("express");
const indexRouter = Router();
const db = require("../db/queries");

const links = [
  { href: "/", text: "Home" },
  { href: "new", text: "New Message" },
];

// const path = require("path");

indexRouter.get("/", async (req, res, next) => {
  try {
    const messages = await db.getAllMessages();
    res.render("index", { title: "Mini Messageboard", messages, links });
  } catch (err) {
    next(err);
  }
});

indexRouter.get("/new", (req, res) => {
  res.render("form", { links });
});

indexRouter.post("/new", async (req, res, next) => {
  try {
    await db.createMessage({
      text: req.body.message_input,
      user: req.body.author_input,
    });
    res.redirect("/");
  } catch (err) {
    next(err);
  }
});

module.exports = { indexRouter };
