const express = require("express");
const router = express.Router();
const path = require("node:path");

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

router.get("/", (req, res) =>
  res.render("index", { title: "Mini Message Board", messages })
);

router.get("/message/:id", (req, res) => {
  const messageId = parseInt(req.params.id);
  if (messageId >= 0 && messageId < messages.length) {
    res.render("messageDetails", { message: messages[messageId] });
  } else {
    res.status(404).send("Message not found");
  }
});

module.exports = { router, messages };
