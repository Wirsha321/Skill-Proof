
const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Save Resume Analysis to MongoDB
router.put('/analysis', auth, async (req, res) => {
  try {
    const {
      targetRole,
      matchScore,
      matchedSkills,
      missingSkills,
      totalSkills,
    } = req.body;

    // Validate incoming data
    if (
      !targetRole ||
      typeof matchScore !== 'number' ||
      matchScore < 0 ||
      matchScore > 100 ||
      !Array.isArray(matchedSkills) ||
      !Array.isArray(missingSkills) ||
      typeof totalSkills !== 'number'
    ) {
      return res.status(400).json({
        message: 'Invalid resume analysis data',
      });
    }

    // Find logged-in user
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    // Update resume analysis
    user.resumeAnalysis = {
      targetRole,
      matchScore,
      matchedSkills,
      missingSkills,
      totalSkills,
      analyzedAt: new Date(),
    };

    // Update user's matched skills
    user.skills = [...new Set(matchedSkills)];

    // Update user's target role
    user.role = targetRole;

    // Save changes to MongoDB
    await user.save();

    return res.status(200).json({
      message: 'Resume analysis saved successfully!',
      resumeAnalysis: user.resumeAnalysis,
    });

  } catch (error) {
    console.error('Resume Analysis Save Error:', error);

    return res.status(500).json({
      message: 'Could not save resume analysis',
      error: error.message,
    });
  }
});

// Get public profile by unique slug
router.get('/:slug', async (req, res) => {
  try {
    const user = await User.findOne({
      profileSlug: req.params.slug,
      isPublic: true,
    }).select(
      'name role skills verifiedBadges achievements resumeAnalysis profileSlug createdAt'
    );

    if (!user) {
      return res.status(404).json({
        message: 'Public profile not found',
      });
    }

    return res.status(200).json({
      message: 'Public profile loaded successfully',
      profile: user,
    });

  } catch (error) {
    console.error('Public Profile Error:', error);

    return res.status(500).json({
      message: 'Could not load public profile',
      error: error.message,
    });
  }
});

module.exports = router;
