'use strict';

const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');
const { sendError } = require('../utils/responseHelper');

const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return sendError(res, 'Token tidak ditemukan. Silakan login terlebih dahulu.', 401);
  }

  try {
    const decoded = jwt.verify(token, jwtConfig.secret);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return sendError(res, 'Token sudah kadaluarsa. Silakan login ulang.', 401);
    }
    return sendError(res, 'Token tidak valid.', 401);
  }
};

module.exports = { authenticate };