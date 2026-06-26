'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('review_results', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      review_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'code_reviews',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      issue_type: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      severity: {
        type: Sequelize.ENUM('Low', 'Medium', 'High'),
        allowNull: false
      },
      message: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      recommendation: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      line_number: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('review_results');
  }
};