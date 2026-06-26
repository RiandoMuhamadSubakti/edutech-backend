'use strict';

const authService = require('../services/authService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

const register = async (req, res) => {
  try {
    const { username, email, password, full_name } = req.body;
    const user = await authService.register({ username, email, password, full_name });
    return sendSuccess(res, 'Registrasi berhasil.', user, 201);
  } catch (err) {
    return sendError(res, err.message, err.statusCode || 500);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login({ email, password });
    return sendSuccess(res, 'Login berhasil.', result);
  } catch (err) {
    return sendError(res, err.message, err.statusCode || 500);
  }
};

const logout = (req, res) => {
  // JWT stateless, logout dilakukan di frontend dengan menghapus token
  return sendSuccess(res, 'Logout berhasil.');
};

const getMe = async (req, res) => {
  try {
    const { id } = req.user;
    const { User } = require('../models');
    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });
    if (!user) return sendError(res, 'User tidak ditemukan.', 404);
    return sendSuccess(res, 'Data user berhasil diambil.', user);
  } catch (err) {
    return sendError(res, err.message, 500);
  }
};

module.exports = { register, login, logout, getMe };