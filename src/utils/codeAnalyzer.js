'use strict';

/**
 * LOGIC CODE REVIEWER - AGENTIC CORE
 * Rule-based engine untuk menganalisis kualitas kode.
 * Tidak menggunakan AI eksternal. Murni algoritma internal Node.js.
 */

// ─── RULE 1: Magic Number Detection ───────────────────────────────────────────
function detectMagicNumbers(lines) {
  const issues = [];
  // Regex: cari angka yang langsung dipakai, bukan 0 atau 1, bukan bagian dari string
  const magicNumberRegex = /(?<!['"\/\*])\b(?!0\b|1\b)\d{2,}\b(?!['"\/])/g;

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    // Skip baris komentar dan definisi konstanta
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.includes('const ') || trimmed.includes('final ')) return;

    const matches = trimmed.match(magicNumberRegex);
    if (matches) {
      issues.push({
        issue_type: 'Magic Number Detection',
        severity: 'Medium',
        message: `Baris ${index + 1}: Ditemukan magic number "${matches[0]}". Hindari angka literal langsung di kode.`,
        recommendation: 'Deklarasikan sebagai konstanta. Contoh: const MAX_RETRY = 5;',
        line_number: index + 1
      });
    }
  });

  return issues;
}

// ─── RULE 2: Hardcoded Value Detection ────────────────────────────────────────
function detectHardcodedValues(lines) {
  const issues = [];
  // Pola: URL, password, secret, api key, token yang ditulis langsung
  const hardcodedPatterns = [
    { pattern: /https?:\/\/[^\s'"]+/g, label: 'URL hardcoded' },
    { pattern: /password\s*[=:]\s*['"][^'"]{3,}['"]/gi, label: 'Password hardcoded' },
    { pattern: /secret\s*[=:]\s*['"][^'"]{3,}['"]/gi, label: 'Secret key hardcoded' },
    { pattern: /api[_-]?key\s*[=:]\s*['"][^'"]{5,}['"]/gi, label: 'API key hardcoded' },
    { pattern: /token\s*[=:]\s*['"][^'"]{5,}['"]/gi, label: 'Token hardcoded' }
  ];

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;

    hardcodedPatterns.forEach(({ pattern, label }) => {
      if (pattern.test(trimmed)) {
        issues.push({
          issue_type: 'Hardcoded Value Detection',
          severity: 'High',
          message: `Baris ${index + 1}: Ditemukan ${label}. Nilai sensitif tidak boleh ditulis langsung.`,
          recommendation: 'Pindahkan ke file .env dan akses via process.env.VARIABLE_NAME',
          line_number: index + 1
        });
      }
      pattern.lastIndex = 0; // reset regex state
    });
  });

  return issues;
}

// ─── RULE 3: Console Log Overuse Detection ────────────────────────────────────
function detectConsoleLogOveruse(lines) {
  const issues = [];
  let consoleCount = 0;
  const consoleLines = [];

  lines.forEach((line, index) => {
    if (line.includes('console.log') || line.includes('console.error') || line.includes('console.warn')) {
      consoleCount++;
      consoleLines.push(index + 1);
    }
  });

  // Lebih dari 3 console log dianggap berlebihan
  if (consoleCount > 3) {
    issues.push({
      issue_type: 'Console Log Overuse Detection',
      severity: 'Low',
      message: `Ditemukan ${consoleCount} console statement (baris: ${consoleLines.slice(0, 5).join(', ')}${consoleLines.length > 5 ? '...' : ''}). Terlalu banyak untuk production.`,
      recommendation: 'Hapus console.log debug sebelum production. Gunakan library logging seperti winston jika perlu.',
      line_number: consoleLines[0]
    });
  }

  return issues;
}

// ─── RULE 4: Nested If Detection ──────────────────────────────────────────────
function detectNestedIf(lines) {
  const issues = [];
  let maxDepth = 0;
  let currentDepth = 0;
  let deepestLine = 0;

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    // Hitung if yang masuk
    if (/\bif\s*\(/.test(trimmed)) {
      currentDepth++;
      if (currentDepth > maxDepth) {
        maxDepth = currentDepth;
        deepestLine = index + 1;
      }
    }
    // Hitung closing brace yang menurunkan depth
    const openBraces = (line.match(/\{/g) || []).length;
    const closeBraces = (line.match(/\}/g) || []).length;
    currentDepth = Math.max(0, currentDepth - Math.max(0, closeBraces - openBraces));
  });

  if (maxDepth >= 3) {
    issues.push({
      issue_type: 'Nested If Detection',
      severity: 'High',
      message: `Ditemukan nested if sedalam ${maxDepth} level (sekitar baris ${deepestLine}). Terlalu dalam dan sulit dibaca.`,
      recommendation: 'Gunakan Early Return Pattern atau ekstrak logika ke fungsi terpisah untuk mengurangi nesting.',
      line_number: deepestLine
    });
  }

  return issues;
}

// ─── RULE 5: Long Function Detection ──────────────────────────────────────────
function detectLongFunctions(lines) {
  const issues = [];
  let functionStart = -1;
  let functionName = '';
  let braceDepth = 0;
  let inFunction = false;

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Deteksi awal fungsi
    const funcMatch = trimmed.match(/(?:function\s+(\w+)|(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s*)?\(.*\)\s*=>|\b(\w+)\s*\(.*\)\s*\{)/);
    if (funcMatch && !inFunction) {
      inFunction = true;
      functionStart = index;
      functionName = funcMatch[1] || funcMatch[2] || funcMatch[3] || 'anonymous';
      braceDepth = 0;
    }

    if (inFunction) {
      braceDepth += (line.match(/\{/g) || []).length;
      braceDepth -= (line.match(/\}/g) || []).length;

      if (braceDepth <= 0 && functionStart !== -1) {
        const functionLength = index - functionStart + 1;
        if (functionLength > 30) {
          issues.push({
            issue_type: 'Long Function Detection',
            severity: 'Medium',
            message: `Fungsi "${functionName}" memiliki ${functionLength} baris (mulai baris ${functionStart + 1}). Terlalu panjang.`,
            recommendation: 'Pecah fungsi panjang menjadi fungsi-fungsi kecil yang masing-masing memiliki satu tanggung jawab (Single Responsibility).',
            line_number: functionStart + 1
          });
        }
        inFunction = false;
        functionStart = -1;
      }
    }
  });

  return issues;
}

// ─── RULE 6: Too Many Parameters Detection ────────────────────────────────────
function detectTooManyParameters(lines) {
  const issues = [];

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;

    // Cari definisi fungsi dengan parameternya
    const funcMatch = trimmed.match(/(?:function\s+\w*|(?:const|let|var)\s+\w+\s*=\s*(?:async\s*)?)\s*\(([^)]*)\)/);
    if (funcMatch) {
      const params = funcMatch[1].split(',').filter(p => p.trim() !== '');
      if (params.length > 4) {
        issues.push({
          issue_type: 'Too Many Parameters Detection',
          severity: 'Medium',
          message: `Baris ${index + 1}: Fungsi memiliki ${params.length} parameter. Terlalu banyak.`,
          recommendation: 'Gunakan object sebagai parameter. Contoh: function doSomething({ param1, param2, param3 }) {}',
          line_number: index + 1
        });
      }
    }
  });

  return issues;
}

// ─── RULE 7: Poor Variable Naming Detection ───────────────────────────────────
function detectPoorVariableNaming(lines) {
  const issues = [];
  // Nama variabel satu huruf (kecuali i, j, k yang umum di loop)
  const poorNameRegex = /(?:const|let|var)\s+([a-z])\s*=/g;
  const allowedSingleLetters = new Set(['i', 'j', 'k', 'x', 'y', 'z', 'e', 'n']);

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;

    let match;
    while ((match = poorNameRegex.exec(trimmed)) !== null) {
      const varName = match[1];
      if (!allowedSingleLetters.has(varName)) {
        issues.push({
          issue_type: 'Poor Variable Naming Detection',
          severity: 'Medium',
          message: `Baris ${index + 1}: Nama variabel "${varName}" terlalu singkat dan tidak deskriptif.`,
          recommendation: 'Gunakan nama yang menjelaskan isi variabel. Contoh: "userData" daripada "u", "totalPrice" daripada "t".',
          line_number: index + 1
        });
      }
    }
    poorNameRegex.lastIndex = 0;
  });

  return issues;
}

// ─── RULE 8: Duplicate Code Detection ────────────────────────────────────────
function detectDuplicateCode(lines) {
  const issues = [];
  const lineMap = new Map();

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    // Skip baris pendek, komentar, kurung kurawal saja
    if (trimmed.length < 20 || trimmed.startsWith('//') || trimmed === '{' || trimmed === '}' || trimmed === '') return;

    if (lineMap.has(trimmed)) {
      const firstOccurrence = lineMap.get(trimmed);
      issues.push({
        issue_type: 'Duplicate Code Detection',
        severity: 'High',
        message: `Baris ${index + 1}: Kode duplikat ditemukan (sama dengan baris ${firstOccurrence + 1}).`,
        recommendation: 'Ekstrak kode duplikat menjadi fungsi atau helper yang bisa digunakan ulang (DRY Principle).',
        line_number: index + 1
      });
    } else {
      lineMap.set(trimmed, index);
    }
  });

  // Batasi maksimal 3 laporan duplikat agar tidak spam
  return issues.slice(0, 3);
}

// ─── RULE 9: Missing Comments Detection ──────────────────────────────────────
function detectMissingComments(lines) {
  const issues = [];
  const totalLines = lines.length;
  if (totalLines < 10) return issues; // Kode pendek tidak diwajibkan komentar

  const commentLines = lines.filter(line => {
    const t = line.trim();
    return t.startsWith('//') || t.startsWith('/*') || t.startsWith('*') || t.startsWith('#');
  }).length;

  const commentRatio = commentLines / totalLines;

  // Kurang dari 5% baris adalah komentar
  if (commentRatio < 0.05) {
    issues.push({
      issue_type: 'Missing Comments Detection',
      severity: 'Low',
      message: `Hanya ${commentLines} dari ${totalLines} baris yang berupa komentar (${(commentRatio * 100).toFixed(1)}%). Komentar sangat minim.`,
      recommendation: 'Tambahkan komentar pada fungsi utama, logika kompleks, dan bagian yang tidak langsung jelas.',
      line_number: 1
    });
  }

  return issues;
}

// ─── RULE 10: Basic Complexity Detection ─────────────────────────────────────
function detectComplexity(lines) {
  const issues = [];
  let complexityScore = 1; // Cyclomatic complexity dimulai dari 1

  // Setiap keyword percabangan menambah kompleksitas
  const complexityKeywords = /\b(if|else if|while|for|case|catch|&&|\|\|)\b/g;

  lines.forEach(line => {
    const matches = line.match(complexityKeywords);
    if (matches) complexityScore += matches.length;
  });

  if (complexityScore > 10) {
    issues.push({
      issue_type: 'Basic Complexity Detection',
      severity: 'High',
      message: `Kompleksitas siklomatik kode diperkirakan ${complexityScore}. Melebihi batas yang disarankan (10).`,
      recommendation: 'Kurangi cabang kondisi. Pecah logika kompleks menjadi fungsi-fungsi yang lebih kecil dan sederhana.',
      line_number: 1
    });
  }

  return issues;
}

// ─── SCORING ENGINE ──────────────────────────────────────────────────────────
function calculateScore(issues) {
  // Setiap issue mengurangi skor berdasarkan severity
  const penaltyMap = {
    'High': 15,
    'Medium': 8,
    'Low': 3
  };

  let totalPenalty = 0;
  issues.forEach(issue => {
    totalPenalty += penaltyMap[issue.severity] || 5;
  });

  const score = Math.max(0, 100 - totalPenalty);
  return score;
}

// ─── MAIN ANALYZER ───────────────────────────────────────────────────────────
function analyzeCode(code) {
  if (!code || typeof code !== 'string') {
    return { score: 0, issues: [], total_issues: 0 };
  }

  const lines = code.split('\n');
  const allIssues = [];

  // Jalankan semua rule
  allIssues.push(...detectMagicNumbers(lines));
  allIssues.push(...detectHardcodedValues(lines));
  allIssues.push(...detectConsoleLogOveruse(lines));
  allIssues.push(...detectNestedIf(lines));
  allIssues.push(...detectLongFunctions(lines));
  allIssues.push(...detectTooManyParameters(lines));
  allIssues.push(...detectPoorVariableNaming(lines));
  allIssues.push(...detectDuplicateCode(lines));
  allIssues.push(...detectMissingComments(lines));
  allIssues.push(...detectComplexity(lines));

  const score = calculateScore(allIssues);

  return {
    score,
    total_issues: allIssues.length,
    issues: allIssues
  };
}

module.exports = { analyzeCode };