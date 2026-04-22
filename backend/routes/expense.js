const express = require("express");
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const expense = new Expense({ ...req.body, userId: req.user.id });
  await expense.save();
  res.send("Added");
});

router.get("/", auth, async (req, res) => {
  const data = await Expense.find({ userId: req.user.id });
  res.json(data);
});

module.exports = router;