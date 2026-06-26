'use strict';

const codeReviewService = require('../services/codeReviewService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

const submitReview = async (req, res) => {
  try {
    const userId = req.user.id;
    const { code, language } = req.body;
    const result = await codeReviewService.submitReview(userId, { code, language });
    return sendSuccess(res, 'Kode berhasil dianalisis.', result, 201);
  } catch (err) {
    return sendError(res, err.message, err.statusCode || 500);
  }
};

const getHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const history = await codeReviewService.getHistory(userId);
    return sendSuccess(res, 'Riwayat review berhasil diambil.', history);
  } catch (err) {
    return sendError(res, err.message, 500);
  }
};

const getReviewDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const detail = await codeReviewService.getReviewDetail(id, userId);
    return sendSuccess(res, 'Detail review berhasil diambil.', detail);
  } catch (err) {
    return sendError(res, err.message, err.statusCode || 500);
  }
};

module.exports = { submitReview, getHistory, getReviewDetail };