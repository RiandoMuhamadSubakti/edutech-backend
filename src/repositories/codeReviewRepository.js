'use strict';

const { CodeReview, ReviewResult, User } = require('../models');

const create = async (data) => {
  return await CodeReview.create(data);
};

const createResults = async (results) => {
  return await ReviewResult.bulkCreate(results);
};

const findAllByUser = async (userId) => {
  return await CodeReview.findAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
    attributes: { exclude: ['code_input'] }
  });
};

const findById = async (id, userId) => {
  return await CodeReview.findOne({
    where: { id, user_id: userId },
    include: [
      {
        model: ReviewResult,
        as: 'results',
        attributes: ['issue_type', 'severity', 'message', 'recommendation', 'line_number']
      }
    ]
  });
};

const findDetailById = async (id) => {
  return await CodeReview.findByPk(id, {
    include: [
      {
        model: ReviewResult,
        as: 'results'
      }
    ]
  });
};

module.exports = { create, createResults, findAllByUser, findById, findDetailById };