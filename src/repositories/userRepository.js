'use strict';

const { User } = require('../models');

const findByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};

const findByUsername = async (username) => {
  return await User.findOne({ where: { username } });
};

const findById = async (id) => {
  return await User.findByPk(id, {
    attributes: { exclude: ['password'] }
  });
};

const create = async (data) => {
  return await User.create(data);
};

const update = async (id, data) => {
  await User.update(data, { where: { id } });
  return await findById(id);
};

module.exports = { findByEmail, findByUsername, findById, create, update };