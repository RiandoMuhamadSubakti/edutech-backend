'use strict';

const leaderboardService = require('../services/leaderboardService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

const getLeaderboard = async (req, res) => {
  try {
    const data = await leaderboardService.getLeaderboard();
    return sendSuccess(res, 'Leaderboard berhasil diambil.', data);
  } catch (err) {
    return sendError(res, err.message, 500);
  }
};

module.exports = { getLeaderboard };