const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "static")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "templates"));

const userRoutes = require("./routes/user");
app.use("/", userRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
