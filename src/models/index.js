'use strict';

const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  logging: false
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require('./User')(sequelize, Sequelize);
db.CodeReview = require('./CodeReview')(sequelize, Sequelize);
db.ReviewResult = require('./ReviewResult')(sequelize, Sequelize);
db.ReviewRule = require('./ReviewRule')(sequelize, Sequelize);
db.Leaderboard = require('./Leaderboard')(sequelize, Sequelize);

// Associations
db.User.hasMany(db.CodeReview, { foreignKey: 'user_id', as: 'codeReviews' });
db.CodeReview.belongsTo(db.User, { foreignKey: 'user_id', as: 'user' });

db.CodeReview.hasMany(db.ReviewResult, { foreignKey: 'review_id', as: 'results' });
db.ReviewResult.belongsTo(db.CodeReview, { foreignKey: 'review_id', as: 'codeReview' });

db.User.hasOne(db.Leaderboard, { foreignKey: 'user_id', as: 'leaderboard' });
db.Leaderboard.belongsTo(db.User, { foreignKey: 'user_id', as: 'user' });

module.exports = db;