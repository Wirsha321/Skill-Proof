const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const router = express.Router();
console.log('AUTH ROUTES LOADED');

// Signup API
router.post('/signup', async (req, res) => {
    console.log('SIGNUP ROUTE REGISTERED');
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Please fill all fields'
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: 'Account created successfully!',
    });
  } catch (error) {
    res.status(500).json({
      message: 'Signup failed',
      error: error.message,
    });
  }
});

module.exports = router;