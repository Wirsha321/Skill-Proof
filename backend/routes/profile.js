
const express = require('express');
const User = require('../models/User');

const router = express.Router();

// Get public profile by unique slug
router.get('/:slug', async (req, res) => {
  try {
    const user = await User.findOne({
      profileSlug: req.params.slug,
      isPublic: true,
    }).select(
      'name role skills verifiedBadges achievements profileSlug createdAt'
    );

    if (!user) {
      return res.status(404).json({
        message: 'Public profile not found',
      });
    }

    res.status(200).json({
      message: 'Public profile loaded successfully',
      profile: user,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Could not load public profile',
    });
  }
});

module.exports = router;
