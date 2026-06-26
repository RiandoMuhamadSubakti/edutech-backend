'use strict';

const { analyzeCode } = require('../utils/codeAnalyzer');
const codeReviewRepository = require('../repositories/codeReviewRepository');
const leaderboardRepository = require('../repositories/leaderboardRepository');
const userRepository = require('../repositories/userRepository');

const submitReview = async (userId, { code, language = 'javascript' }) => {
  // Jalankan analisis kode
  const analysisResult = analyzeCode(code);

  // Simpan review ke database
  const review = await codeReviewRepository.create({
    user_id: userId,
    code_input: code,
    language,
    score: analysisResult.score,
    total_issues: analysisResult.total_issues,
    status: 'completed'
  });

  // Simpan semua issue ke review_results
  if (analysisResult.issues.length > 0) {
    const resultsToSave = analysisResult.issues.map(issue => ({
      review_id: review.id,
      issue_type: issue.issue_type,
      severity: issue.severity,
      message: issue.message,
      recommendation: issue.recommendation || null,
      line_number: issue.line_number || null
    }));

    await codeReviewRepository.createResults(resultsToSave);
  }

  // Update statistik user
  const user = await userRepository.findById(userId);
  const newTotalReviews = (user.total_reviews || 0) + 1;
  const newAvgScore = ((user.avg_score || 0) * (newTotalReviews - 1) + analysisResult.score) / newTotalReviews;

  await userRepository.update(userId, {
    total_reviews: newTotalReviews,
    avg_score: parseFloat(newAvgScore.toFixed(2))
  });

  // Update leaderboard
  const leaderboard = await leaderboardRepository.findOrCreateByUserId(userId);
  const newBestScore = Math.max(leaderboard.best_score || 0, analysisResult.score);

  await leaderboardRepository.update(userId, {
    total_reviews: newTotalReviews,
    avg_score: parseFloat(newAvgScore.toFixed(2)),
    best_score: newBestScore,
    updated_at: new Date()
  });

  // Recalculate ranking semua user
  await leaderboardRepository.recalculateRanks();

  return {
    review_id: review.id,
    score: analysisResult.score,
    total_issues: analysisResult.total_issues,
    issues: analysisResult.issues,
    language
  };
};

const getHistory = async (userId) => {
  return await codeReviewRepository.findAllByUser(userId);
};

const getReviewDetail = async (reviewId, userId) => {
  const review = await codeReviewRepository.findById(reviewId, userId);
  if (!review) {
    throw { statusCode: 404, message: 'Review tidak ditemukan.' };
  }
  return review;
};

module.exports = { submitReview, getHistory, getReviewDetail };