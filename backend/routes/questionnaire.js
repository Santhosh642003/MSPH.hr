const express = require("express");
const router = express.Router();
const QuestionnaireResponse = require("../models/QuestionnaireResponse");
const Question = require("../models/Question");
const auth = require("../middleware/auth");
const db = require('../db');

// Submit questionnaire answers
router.post("/submit_questionnaire", auth, async (req, res) => {
  try {
    if (!db.isConnected()) return res.status(503).json({ message: 'Database unavailable' });
    const { answers } = req.body;
    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ message: "Answers are required" });
    }

    const response = new QuestionnaireResponse({
      userId: req.user.id,
      answers
    });

    await response.save();
    res.json({ message: "Questionnaire submitted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all responses of logged-in user
router.get("/summary", auth, async (req, res) => {
  try {
    if (!db.isConnected()) return res.status(503).json({ message: 'Database unavailable' });
    const responses = await QuestionnaireResponse.find({ userId: req.user.id });
    res.json(responses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
