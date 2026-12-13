'use strict';
/** Tiny DOM helpers. Text is always inserted as text nodes (no innerHTML => no XSS). */
const $ = (s) => document.querySelector(s);
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  Object.assign(e, attrs);
  kids.flat().forEach((k) => e.append(k));
  return e;
}
const inr = (n) => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const stat = (k, v) => el('div', { className: 'card' }, el('div', { className: 'sub' }, k), el('div', { className: 'big' }, v));
