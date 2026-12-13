'use strict';
(function (g) {
  const COMMON = ['password', 'qwerty', 'letmein', 'admin', 'welcome', 'iloveyou', 'dragon', 'monkey', 'abc123', 'login', '123456'];
  const SETS = { lower: 'abcdefghijklmnopqrstuvwxyz', upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', digit: '0123456789', symbol: '!@#$%^&*()-_=+[]{};:,.?' };
  function poolSize(pw) {
    return (/[a-z]/.test(pw) ? 26 : 0) + (/[A-Z]/.test(pw) ? 26 : 0) + (/\d/.test(pw) ? 10 : 0) + (/[^A-Za-z0-9]/.test(pw) ? 33 : 0);
  }
  /** Estimated entropy: length * log2(pool), minus a penalty per repeated/sequential step, capped for common words. */
  function entropyBits(pw) {
    if (!pw) return 0;
    const per = Math.log2(poolSize(pw));
    let bits = pw.length * per;
    for (let i = 1; i < pw.length; i++) if (Math.abs(pw.charCodeAt(i) - pw.charCodeAt(i - 1)) <= 1) bits -= 0.9 * per;
    if (COMMON.some((w) => pw.toLowerCase().includes(w))) bits = Math.min(bits, 20);
    return Math.max(0, bits);
  }
  /** Average time to guess at 1e10 guesses/second (offline attack on a fast hash). */
  const crackSeconds = (bits) => Math.pow(2, Math.max(bits - 1, 0)) / 1e10;
  function human(s) {
    const u = [['years', 31557600], ['days', 86400], ['hours', 3600], ['minutes', 60]];
    if (s < 1) return 'instantly';
    for (const [n, v] of u) if (s >= v) return s / v > 1e9 ? 'billions of years or more' : `${Math.round(s / v).toLocaleString('en-IN')} ${n}`;
    return `${Math.round(s)} seconds`;
  }
  /** Uniform integer in [0,n) via rejection sampling (avoids modulo bias). */
  function randInt(n, fill = (b) => crypto.getRandomValues(b)) {
    const limit = Math.floor(2 ** 32 / n) * n; let x;
    do { x = fill(new Uint32Array(1))[0]; } while (x >= limit);
    return x % n;
  }
  /** Guarantees one character from each chosen set, then Fisher-Yates shuffles. */
  function generate(len, sets, fill) {
    if (!sets.length || len < sets.length) throw new Error('Invalid options');
    const all = sets.join(''), c = sets.map((s) => s[randInt(s.length, fill)]);
    while (c.length < len) c.push(all[randInt(all.length, fill)]);
    for (let i = c.length - 1; i > 0; i--) { const j = randInt(i + 1, fill); [c[i], c[j]] = [c[j], c[i]]; }
    return c.join('');
  }
  const api = { entropyBits, crackSeconds, human, randInt, generate, SETS };
  if (typeof module === 'object') module.exports = api; else g.VaultMeter = api;
})(this);
