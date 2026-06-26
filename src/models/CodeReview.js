'use strict';

module.exports = (sequelize, DataTypes) => {
  const CodeReview = sequelize.define('CodeReview', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    code_input: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    language: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'javascript'
    },
    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    total_issues: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    status: {
      type: DataTypes.ENUM('completed', 'failed'),
      defaultValue: 'completed'
    }
  }, {
    tableName: 'code_reviews',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  return CodeReview;
};