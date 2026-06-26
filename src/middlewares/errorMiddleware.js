'use strict';

const { sendError } = require('../utils/responseHelper');

const notFound = (req, res) => {
  return sendError(res, `Route ${req.originalUrl} tidak ditemukan.`, 404);
};

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  const statusCode = err.statusCode || 500;
  return sendError(res, err.message || 'Terjadi kesalahan pada server.', statusCode);
};

module.exports = { notFound, errorHandler };