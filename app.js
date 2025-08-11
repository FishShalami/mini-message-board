require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const { indexRouter } = require("./routers/indexRouter");
const messageRouter = require("./routers/messageRouter");
const db = require("./db/queries");
const { body, validationResult } = require("express-validator");

//serve static files
// app.use(express.static(path.join(__dirname, "public")));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false }));

app.use("/", indexRouter);
app.use("/message", messageRouter);

(async () => {
  try {
    await db.init();
    const port = process.env.PORT || 3001;
    app.listen(port, () => {
      console.log(`Listening on port ${port}`);
    });
  } catch (err) {
    console.log("DB init failed: ", err);
    process.exit(1);
  }
})();
