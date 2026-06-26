'use strict';

const { analyzeCode } = require('../src/utils/codeAnalyzer');

describe('RULE 1 - Magic Number Detection', () => {
  test('Mendeteksi magic number pada kode buruk', () => {
    const code = `
function checkAge(age) {
  if (age > 17) {
    return true;
  }
  if (age > 65) {
    return false;
  }
}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Magic Number Detection');
    expect(has).toBe(true);
  });

  test('Tidak mendeteksi magic number pada konstanta', () => {
    const code = `
const MIN_AGE = 17;
const MAX_AGE = 65;
function checkAge(age) {
  if (age > MIN_AGE) return true;
  return false;
}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Magic Number Detection');
    expect(has).toBe(false);
  });
});

describe('RULE 2 - Hardcoded Value Detection', () => {
  test('Mendeteksi password hardcoded', () => {
    const code = `const password = "supersecret123";`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Hardcoded Value Detection');
    expect(has).toBe(true);
  });

  test('Mendeteksi URL hardcoded', () => {
    const code = `const url = "https://api.example.com/v1/users";`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Hardcoded Value Detection');
    expect(has).toBe(true);
  });
});

describe('RULE 3 - Console Log Overuse Detection', () => {
  test('Mendeteksi console.log berlebihan (> 3)', () => {
    const code = `
function test() {
  console.log("a");
  console.log("b");
  console.log("c");
  console.log("d");
  return true;
}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Console Log Overuse Detection');
    expect(has).toBe(true);
  });

  test('Tidak mendeteksi jika console.log sedikit (3 atau kurang)', () => {
    const code = `
function test() {
  console.log("start");
  const x = 1 + 1;
  console.log("end");
  return x;
}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Console Log Overuse Detection');
    expect(has).toBe(false);
  });
});

describe('RULE 4 - Nested If Detection', () => {
  test('Mendeteksi nested if 3 level', () => {
    const code = `
function check(a, b, c) {
  if (a > 0) {
    if (b > 0) {
      if (c > 0) {
        return true;
      }
    }
  }
  return false;
}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Nested If Detection');
    expect(has).toBe(true);
  });

  test('Tidak mendeteksi nested if dangkal', () => {
    const code = `
function check(a, b) {
  if (a > 0) {
    return true;
  }
  if (b > 0) {
    return false;
  }
  return null;
}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Nested If Detection');
    expect(has).toBe(false);
  });
});

describe('RULE 5 - Long Function Detection', () => {
  test('Mendeteksi fungsi lebih dari 30 baris', () => {
    const longLines = Array(35).fill('  const x = 1;').join('\n');
    const code = `function longFunction() {\n${longLines}\n}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Long Function Detection');
    expect(has).toBe(true);
  });
});

describe('RULE 6 - Too Many Parameters Detection', () => {
  test('Mendeteksi fungsi dengan lebih dari 4 parameter', () => {
    const code = `function createUser(name, email, password, age, address, phone) { return true; }`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Too Many Parameters Detection');
    expect(has).toBe(true);
  });

  test('Tidak mendeteksi fungsi dengan 4 parameter atau kurang', () => {
    const code = `function createUser(name, email, password, age) { return true; }`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Too Many Parameters Detection');
    expect(has).toBe(false);
  });
});

describe('RULE 7 - Poor Variable Naming Detection', () => {
  test('Mendeteksi nama variabel satu huruf tidak standar', () => {
    const code = `const a = "user data";`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Poor Variable Naming Detection');
    expect(has).toBe(true);
  });

  test('Tidak mendeteksi i, j, k (variabel loop standar)', () => {
    const code = `for (let i = 0; i < 10; i++) { console.log(i); }`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Poor Variable Naming Detection');
    expect(has).toBe(false);
  });
});

describe('RULE 8 - Duplicate Code Detection', () => {
  test('Mendeteksi kode duplikat', () => {
    const code = `
const userData = getUserFromDatabase(userId);
const userData = getUserFromDatabase(userId);
    `;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Duplicate Code Detection');
    expect(has).toBe(true);
  });
});

describe('RULE 9 - Missing Comments Detection', () => {
  test('Mendeteksi kode panjang tanpa komentar', () => {
    const lines = Array(20).fill('const value = doSomething(param);').join('\n');
    const result = analyzeCode(lines);
    const has = result.issues.some(i => i.issue_type === 'Missing Comments Detection');
    expect(has).toBe(true);
  });
});

describe('RULE 10 - Basic Complexity Detection', () => {
  test('Mendeteksi kompleksitas tinggi', () => {
    const code = `
function complex(a, b, c, d, e) {
  if (a > 0) {
    if (b > 0 && c > 0) {
      if (d > 0 || e > 0) {
        while (d > 0) {
          if (a && b) {
            for (let i = 0; i < 10; i++) {
              if (e || a) {
                if (b && c) {
                  switch(b) {
                    case 1: break;
                    case 2: break;
                    case 3: break;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}`;
    const result = analyzeCode(code);
    const has = result.issues.some(i => i.issue_type === 'Basic Complexity Detection');
    expect(has).toBe(true);
  });
});

describe('SCORING ENGINE', () => {
  test('Kode kosong mengembalikan skor 0', () => {
    expect(analyzeCode('').score).toBe(0);
    expect(analyzeCode(null).score).toBe(0);
    expect(analyzeCode(undefined).score).toBe(0);
  });

  test('Skor tidak pernah negatif', () => {
    const badCode = `
var a = "https://api.bad.com/v1";
const password = "secret123";
console.log(a); console.log(a); console.log(a); console.log(a);
function bad(p1,p2,p3,p4,p5,p6){ if(p1){if(p2){if(p3){return p4}}} }
const b = doSomething(badParam);
const b = doSomething(badParam);
    `;
    const result = analyzeCode(badCode);
    expect(result.score).toBeGreaterThanOrEqual(0);
  });

  test('Kode bersih mendapat skor >= 80', () => {
    const cleanCode = `
// Fungsi menghitung total harga setelah diskon
const MAX_DISCOUNT = 0.5;
const TAX_RATE = 0.11;

/**
 * Menghitung total harga
 * @param {number} price - harga satuan
 * @param {number} quantity - jumlah item
 * @returns {number} total harga
 */
function calculateTotal(price, quantity) {
  // Validasi input
  if (price <= 0) return 0;
  if (quantity <= 0) return 0;

  const subtotal = price * quantity;
  const tax = subtotal * TAX_RATE;
  return subtotal + tax;
}
`;
    const result = analyzeCode(cleanCode);
    expect(result.score).toBeGreaterThanOrEqual(80);
  });

  test('Output selalu memiliki properti score, issues, total_issues', () => {
    const result = analyzeCode('const userData = getUser();');
    expect(result).toHaveProperty('score');
    expect(result).toHaveProperty('issues');
    expect(result).toHaveProperty('total_issues');
    expect(Array.isArray(result.issues)).toBe(true);
  });
});