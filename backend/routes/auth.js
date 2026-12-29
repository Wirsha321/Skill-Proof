
const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const router = express.Router();
// Generate unique public profile slug
const createProfileSlug = (name) => {
  const cleanName = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return `${cleanName}-${Date.now().toString(36)}`;
};
console.log('AUTH ROUTES LOADED');

// Signup API
router.post('/signup', async (req, res) => {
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
        message: 'Email already registered'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
  name,
  email,
  password: hashedPassword,
  profileSlug: createProfileSlug(name),
  isPublic: true
});

    await newUser.save();

    res.status(201).json({
      message: 'Account created successfully!'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Signup failed',
      error: error.message
    });
  }
});
console.log('LOGIN ROUTE REGISTERED');
// Login API
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password'
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }
    if (!user.profileSlug) {
      user.profileSlug = createProfileSlug(user.name);
       user.isPublic = true;
       await user.save();
     }

    res.status(200).json({
      message: 'Login successful!',
     user: {
      id: user._id,
      name: user.name,
      email: user.email,
     profileSlug: user.profileSlug
}
    });

  } catch (error) {
    res.status(500).json({
      message: 'Login failed',
      error: error.message
    });
  }
});

module.exports = router;
