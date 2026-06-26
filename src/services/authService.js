'use strict';

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');
const userRepository = require('../repositories/userRepository');
const leaderboardRepository = require('../repositories/leaderboardRepository');

const register = async ({ username, email, password, full_name }) => {
  // Cek apakah email sudah digunakan
  const existingEmail = await userRepository.findByEmail(email);
  if (existingEmail) {
    throw { statusCode: 409, message: 'Email sudah digunakan.' };
  }

  // Cek apakah username sudah digunakan
  const existingUsername = await userRepository.findByUsername(username);
  if (existingUsername) {
    throw { statusCode: 409, message: 'Username sudah digunakan.' };
  }

  // Hash password
  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Buat user baru
  const user = await userRepository.create({
    username,
    email,
    password: hashedPassword,
    full_name: full_name || null
  });

  // Buat entry leaderboard untuk user baru
  await leaderboardRepository.findOrCreateByUserId(user.id);

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    full_name: user.full_name
  };
};

const login = async ({ email, password }) => {
  // Cari user berdasarkan email
  const user = await userRepository.findByEmail(email);
  if (!user) {
    throw { statusCode: 401, message: 'Email atau password salah.' };
  }

  // Verifikasi password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw { statusCode: 401, message: 'Email atau password salah.' };
  }

  // Generate JWT token
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      email: user.email
    },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn }
  );

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      full_name: user.full_name,
      avatar_url: user.avatar_url
    }
  };
};

module.exports = { register, login };