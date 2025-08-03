const express = require("express");
const app = express();
const path = require("path");
const { indexRouter } = require("./routers/indexRouter");
const messageRouter = require("./routers/messageRouter");

//serve static files
// app.use(express.static(path.join(__dirname, "public")));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false }));

app.use("/", indexRouter);
app.use("/message", messageRouter);

app.listen(3001, () => {
  console.log("Listening on port 3001");
});
