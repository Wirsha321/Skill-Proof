
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  // Public Profile Information
  role: {
    type: String,
    default: 'Computer Science Student',
  },

  skills: {
    type: [String],
    default: [],
  },

  verifiedBadges: {
    type: [String],
    default: [],
  },

  achievements: {
    type: [String],
    default: [],
  },

  // Resume Analysis Information
  resumeAnalysis: {
    targetRole: {
      type: String,
      default: '',
    },
    matchScore: {
      type: Number,
      default: 0,
    },
    matchedSkills: {
      type: [String],
      default: [],
    },
    missingSkills: {
      type: [String],
      default: [],
    },
    totalSkills: {
      type: Number,
      default: 0,
    },
    analyzedAt: {
      type: Date,
      default: null,
    },
  },

  isPublic: {
    type: Boolean,
    default: true,
  },

  profileSlug: {
    type: String,
    unique: true,
    sparse: true,
  },

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
