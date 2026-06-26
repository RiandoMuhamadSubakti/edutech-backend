'use strict';

module.exports = (sequelize, DataTypes) => {
  const Leaderboard = sequelize.define('Leaderboard', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true
    },
    total_reviews: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    avg_score: {
      type: DataTypes.FLOAT,
      defaultValue: 0
    },
    best_score: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    rank: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    tableName: 'leaderboards',
    timestamps: true,
    createdAt: false,
    updatedAt: 'updated_at'
  });

  return Leaderboard;
};