const express = require("express");
const router = express.Router();

const { messages } = require("./indexRoute");

router.post("/", (req, res) => {
  const userName = req.body.name;
  const messageText = req.body.message;
  const message = {
    text: messageText,
    user: userName,
    added: new Date(),
  };

  messages.push(message);
  res.redirect("/");
});
router.get("/", (req, res) => res.render("form"));

module.exports = router;
