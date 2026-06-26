# Logic Code Reviewer — Backend

> Tugas Besar Pemrograman Fullstack — Kelompok 8

## Deskripsi

Backend API untuk platform Logic Code Reviewer. Dibangun menggunakan Node.js, Express.js, Sequelize ORM, dan PostgreSQL via Supabase.

## Teknologi

- Node.js + Express.js
- Sequelize ORM
- PostgreSQL (Supabase)
- JWT Authentication
- bcryptjs

## Cara Menjalankan

### 1. Install dependencies
npm install

### 2. Buat file .env
cp .env.example .env
# Isi DB_URL dengan connection string Supabase kamu

### 3. Jalankan migration
npm run migrate

### 4. Jalankan seeder
npm run seed

### 5. Jalankan server
npm run dev

Server berjalan di http://localhost:5000

## API Endpoints

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | /api/v1/auth/register | ❌ | Registrasi |
| POST | /api/v1/auth/login | ❌ | Login |
| POST | /api/v1/auth/logout | ✅ | Logout |
| GET | /api/v1/auth/me | ✅ | Data user |
| POST | /api/v1/reviews | ✅ | Submit review |
| GET | /api/v1/reviews/history | ✅ | History review |
| GET | /api/v1/reviews/history/:id | ✅ | Detail review |
| GET | /api/v1/leaderboard | ✅ | Leaderboard |
| GET | /api/v1/profile | ✅ | Profil user |
| PUT | /api/v1/profile | ✅ | Update profil |

## Menjalankan Unit Test

npm test

Hasil: 20/20 PASSED

## Anggota Kelompok 8

1. Riando Muhamad Subakti (411231189)
2. Siti Nur Laela (411231023)
3. Yuventus Selly Ullu (411254005)