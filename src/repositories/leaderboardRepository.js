'use strict';

const { Leaderboard, User } = require('../models');

const findOrCreateByUserId = async (userId) => {
  const [record] = await Leaderboard.findOrCreate({
    where: { user_id: userId },
    defaults: {
      user_id: userId,
      total_reviews: 0,
      avg_score: 0,
      best_score: 0,
      rank: 0
    }
  });
  return record;
};

const update = async (userId, data) => {
  return await Leaderboard.update(data, { where: { user_id: userId } });
};

const findAll = async () => {
  return await Leaderboard.findAll({
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'full_name', 'avatar_url']
      }
    ],
    order: [['avg_score', 'DESC'], ['total_reviews', 'DESC']],
    limit: 50
  });
};

const recalculateRanks = async () => {
  const allEntries = await Leaderboard.findAll({
    order: [['avg_score', 'DESC'], ['total_reviews', 'DESC']]
  });

  for (let i = 0; i < allEntries.length; i++) {
    await allEntries[i].update({ rank: i + 1 });
  }
};

module.exports = { findOrCreateByUserId, update, findAll, recalculateRanks };