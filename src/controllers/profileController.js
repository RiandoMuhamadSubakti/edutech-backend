'use strict';

const profileService = require('../services/profileService');
const { sendSuccess, sendError } = require('../utils/responseHelper');

const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await profileService.getProfile(userId);
    return sendSuccess(res, 'Profil berhasil diambil.', profile);
  } catch (err) {
    return sendError(res, err.message, err.statusCode || 500);
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { full_name, avatar_url } = req.body;
    const updated = await profileService.updateProfile(userId, { full_name, avatar_url });
    return sendSuccess(res, 'Profil berhasil diperbarui.', updated);
  } catch (err) {
    return sendError(res, err.message, err.statusCode || 500);
  }
};

module.exports = { getProfile, updateProfile };