'use strict';

const leaderboardRepository = require('../repositories/leaderboardRepository');

const getLeaderboard = async () => {
  const data = await leaderboardRepository.findAll();
  return data.map((entry, index) => ({
    rank: entry.rank || index + 1,
    user_id: entry.user_id,
    username: entry.user?.username || 'Unknown',
    full_name: entry.user?.full_name || '',
    avatar_url: entry.user?.avatar_url || null,
    total_reviews: entry.total_reviews,
    avg_score: entry.avg_score,
    best_score: entry.best_score
  }));
};

module.exports = { getLeaderboard };