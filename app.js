'use strict';
function check() {
  const pw = $('#pw').value, bits = VaultMeter.entropyBits(pw);
  const grade = bits < 40 ? 'Weak' : bits < 60 ? 'Fair' : bits < 80 ? 'Strong' : 'Excellent';
  const res = $('#res'); res.replaceChildren(stat('Strength', grade), stat('Entropy', `${bits.toFixed(0)} bits`), stat('Time to crack', VaultMeter.human(VaultMeter.crackSeconds(bits))));
}
function gen() {
  const S = VaultMeter.SETS, sets = [S.lower, S.upper, S.digit].concat($('#sym').checked ? [S.symbol] : []);
  $('#gout').textContent = VaultMeter.generate(+$('#len').value, sets);
}
$('#pw').addEventListener('input', check);
$('#len').addEventListener('input', () => { $('#lv').textContent = $('#len').value; });
$('#gen').addEventListener('click', gen); check(); gen();
