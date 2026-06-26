'use strict';

const { body, validationResult } = require('express-validator');
const { sendError } = require('../utils/responseHelper');

const validateRegister = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username wajib diisi.')
    .isLength({ min: 3, max: 50 }).withMessage('Username harus antara 3–50 karakter.')
    .matches(/^[a-zA-Z0-9_]+$/).withMessage('Username hanya boleh huruf, angka, dan underscore.'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email wajib diisi.')
    .isEmail().withMessage('Format email tidak valid.'),

  body('password')
    .notEmpty().withMessage('Password wajib diisi.')
    .isLength({ min: 6 }).withMessage('Password minimal 6 karakter.'),

  body('full_name')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Nama lengkap maksimal 100 karakter.'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 'Validasi gagal.', 422, errors.array().map(e => e.msg));
    }
    next();
  }
];

const validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email wajib diisi.')
    .isEmail().withMessage('Format email tidak valid.'),

  body('password')
    .notEmpty().withMessage('Password wajib diisi.'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 'Validasi gagal.', 422, errors.array().map(e => e.msg));
    }
    next();
  }
];

module.exports = { validateRegister, validateLogin };