'use strict';

const express = require('express');
const router = express.Router();

const authRoutes        = require('./authRoutes');
const codeReviewRoutes  = require('./codeReviewRoutes');
const leaderboardRoutes = require('./leaderboardRoutes');
const profileRoutes     = require('./profileRoutes');

router.use('/auth',        authRoutes);
router.use('/reviews',     codeReviewRoutes);
router.use('/leaderboard', leaderboardRoutes);
router.use('/profile',     profileRoutes);

module.exports = router;