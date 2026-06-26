'use strict';

const express = require('express');
const router = express.Router();
const codeReviewController = require('../controllers/codeReviewController');
const { validateCodeReview } = require('../validators/codeReviewValidator');
const { authenticate } = require('../middlewares/authMiddleware');

router.post('/', authenticate, validateCodeReview, codeReviewController.submitReview);
router.get('/history', authenticate, codeReviewController.getHistory);
router.get('/history/:id', authenticate, codeReviewController.getReviewDetail);

module.exports = router;