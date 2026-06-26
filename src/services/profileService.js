'use strict';

const userRepository = require('../repositories/userRepository');
const leaderboardRepository = require('../repositories/leaderboardRepository');

const getProfile = async (userId) => {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw { statusCode: 404, message: 'User tidak ditemukan.' };
  }

  const leaderboard = await leaderboardRepository.findOrCreateByUserId(userId);

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    full_name: user.full_name,
    avatar_url: user.avatar_url,
    total_reviews: user.total_reviews,
    avg_score: user.avg_score,
    rank: leaderboard.rank,
    best_score: leaderboard.best_score
  };
};

const updateProfile = async (userId, { full_name, avatar_url }) => {
  const updatedUser = await userRepository.update(userId, {
    full_name: full_name || null,
    avatar_url: avatar_url || null
  });

  return {
    id: updatedUser.id,
    username: updatedUser.username,
    email: updatedUser.email,
    full_name: updatedUser.full_name,
    avatar_url: updatedUser.avatar_url
  };
};

module.exports = { getProfile, updateProfile };