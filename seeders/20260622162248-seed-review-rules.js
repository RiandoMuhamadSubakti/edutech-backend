'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('review_rules', [
      {
        id: uuidv4(),
        rule_name: 'Magic Number Detection',
        severity: 'Medium',
        description: 'Angka literal yang digunakan langsung di dalam kode tanpa diberi nama konstanta.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Hardcoded Value Detection',
        severity: 'High',
        description: 'Nilai seperti URL, password, atau konfigurasi yang ditulis langsung di dalam kode.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Console Log Overuse Detection',
        severity: 'Low',
        description: 'Terlalu banyak console.log yang seharusnya dihapus sebelum production.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Nested If Detection',
        severity: 'High',
        description: 'Kondisi if yang bersarang terlalu dalam membuat kode sulit dibaca.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Long Function Detection',
        severity: 'Medium',
        description: 'Fungsi yang terlalu panjang (lebih dari 30 baris) harus dipecah.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Too Many Parameters Detection',
        severity: 'Medium',
        description: 'Fungsi dengan lebih dari 4 parameter sulit digunakan dan diuji.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Poor Variable Naming Detection',
        severity: 'Medium',
        description: 'Nama variabel satu huruf atau tidak deskriptif membuat kode sulit dipahami.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Duplicate Code Detection',
        severity: 'High',
        description: 'Blok kode yang berulang harus direfaktor menjadi fungsi terpisah.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Missing Comments Detection',
        severity: 'Low',
        description: 'Kode tanpa komentar sama sekali sulit dipahami orang lain.',
        is_active: true,
        created_at: new Date()
      },
      {
        id: uuidv4(),
        rule_name: 'Basic Complexity Detection',
        severity: 'High',
        description: 'Terlalu banyak kondisi percabangan meningkatkan kompleksitas kode.',
        is_active: true,
        created_at: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('review_rules', null, {});
  }
};