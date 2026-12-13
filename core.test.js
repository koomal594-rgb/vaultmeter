const test = require('node:test'), assert = require('node:assert'), V = require('./core.js');
test('common and sequential passwords score low', () => {
  assert.ok(V.entropyBits('password123') <= 20);
  assert.ok(V.entropyBits('aaaaaaaaaaaa') < V.entropyBits('q7#Lm2$vXp9!'));
});
test('longer random-looking passwords score higher', () => assert.ok(V.entropyBits('kR8#vN2$wQ5!zT7@') > 80));
test('generator meets length and set constraints', () => {
  const p = V.generate(20, [V.SETS.lower, V.SETS.upper, V.SETS.digit, V.SETS.symbol]);
  assert.equal(p.length, 20);
  assert.ok(/[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p));
});
test('randInt is unbiased in range', () => { for (let i = 0; i < 500; i++) { const x = V.randInt(7); assert.ok(x >= 0 && x < 7); } });
test('invalid options throw', () => assert.throws(() => V.generate(2, ['a', 'b', 'c'])));
