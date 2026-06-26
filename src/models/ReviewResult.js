'use strict';

module.exports = (sequelize, DataTypes) => {
  const ReviewResult = sequelize.define('ReviewResult', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    review_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    issue_type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    severity: {
      type: DataTypes.ENUM('Low', 'Medium', 'High'),
      allowNull: false
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    recommendation: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    line_number: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'review_results',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  return ReviewResult;
};