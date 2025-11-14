const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get leaderboard (top users by lowest carbon footprint)
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    const users = await User.find()
      .select('name email totalCarbonFootprint')
      .sort({ totalCarbonFootprint: 1 }) // Sort by lowest footprint (best first)
      .limit(limit);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      name: user.name,
      email: user.email,
      totalCarbonFootprint: user.totalCarbonFootprint.toFixed(2)
    }));

    res.json(leaderboard);
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

