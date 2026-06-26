'use strict';

module.exports = (sequelize, DataTypes) => {
  const ReviewRule = sequelize.define('ReviewRule', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    rule_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    severity: {
      type: DataTypes.ENUM('Low', 'Medium', 'High'),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'review_rules',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  return ReviewRule;
};