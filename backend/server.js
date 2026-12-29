
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');

const app = express();

app.use(cors());
app.use(express.json());

// Signup and Login Routes
app.use('/api/auth', authRoutes);
// Public Profile Routes
app.use('/api/profile', profileRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!');
  })
  .catch((error) => {
    console.error('MongoDB Connection Error:', error.message);
  });

// Test route
app.get('/', (req, res) => {
  res.send('Skill Proof Backend is Running!');
});

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Skill Proof server running on port ${PORT}`);
});
