const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const db = require('../db');

// Signup
router.post("/signup", async (req, res) => {
  try {
    if (!db.isConnected()) return res.status(503).json({ message: 'Database unavailable' });
    const { name, email, password } = req.body;

    if (!name || !email || !password) return res.status(400).json({ message: 'Missing required fields' });

    // check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // save user
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    // create token
    const secret = process.env.JWT_SECRET || 'dev_secret_not_for_prod';
    const token = jwt.sign({ id: user._id }, secret, { expiresIn: '1h' });

    res.json({ user: user.toJSON(), token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    if (!db.isConnected()) return res.status(503).json({ message: 'Database unavailable' });
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(400).json({ message: "Invalid credentials" });

    const secret = process.env.JWT_SECRET || 'dev_secret_not_for_prod';
    const token = jwt.sign({ id: user._id }, secret, { expiresIn: '1h' });

    res.json({ user: user.toJSON(), token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
