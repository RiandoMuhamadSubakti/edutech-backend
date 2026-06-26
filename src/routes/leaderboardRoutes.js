'use strict';

const express = require('express');
const router = express.Router();
const leaderboardController = require('../controllers/leaderboardController');
const { authenticate } = require('../middlewares/authMiddleware');

router.get('/', authenticate, leaderboardController.getLeaderboard);

module.exports = router;