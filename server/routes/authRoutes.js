const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

/*
  ===========================
        SIGNUP ROUTE
  ===========================
*/
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) return res.json({ success: false, msg: "Email already exists" });

    // Hash password
    const hashedPass = await bcrypt.hash(password, 10);

    // Create new user
    user = await User.create({ name, email, password: hashedPass });

    res.json({ success: true, msg: "Signup successful" });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});


/*
  ===========================
         LOGIN ROUTE
  ===========================
*/
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user email
    let user = await User.findOne({ email });
    if (!user) return res.json({ success: false, msg: "User not found" });

    // Check password
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ success: false, msg: "Incorrect password" });

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      msg: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});


/*
  ===========================
      PROTECTED TEST ROUTE
  ===========================
  This verifies JWT is working.
  Only logged-in users can access.
*/
router.get("/secure", authMiddleware, (req, res) => {
  res.json({
    success: true,
    msg: "Secure route accessed!",
    userId: req.userId
  });
});


module.exports = router;
