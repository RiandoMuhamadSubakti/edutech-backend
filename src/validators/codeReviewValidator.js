'use strict';

const { body, validationResult } = require('express-validator');
const { sendError } = require('../utils/responseHelper');

const validateCodeReview = [
  body('code')
    .notEmpty().withMessage('Kode tidak boleh kosong.')
    .isLength({ min: 10 }).withMessage('Kode terlalu pendek untuk dianalisis.')
    .isLength({ max: 50000 }).withMessage('Kode terlalu panjang. Maksimal 50.000 karakter.'),

  body('language')
    .optional()
    .isIn(['javascript', 'python', 'java', 'php', 'typescript', 'other'])
    .withMessage('Bahasa tidak valid.'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 'Validasi gagal.', 422, errors.array().map(e => e.msg));
    }
    next();
  }
];

module.exports = { validateCodeReview };