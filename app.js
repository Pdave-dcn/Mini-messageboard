const express = require("express");
const path = require("node:path");

const app = express();
const PORT = 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const { router: indexRoute } = require("./routes/indexRoute");
const messageRoute = require("./routes/messageRoute");

app.use(express.urlencoded({ extended: true }));
app.use("/", indexRoute);
app.use("/new", messageRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
