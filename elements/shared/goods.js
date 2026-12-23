// Stand-in product pictures. Replace goods('mug') with an <img> of a real photo.
const goods = name => `<svg viewBox="0 0 120 120" aria-hidden="true">${{
  mug: '<path fill="#cde9fc" d="M0 0h120v120H0z"/><path d="M78 50h7q13 0 13 13T82 78h-6" stroke="#fff" stroke-width="7" fill="none"/><path fill="#fff" d="M28 38h52v40q0 14-14 14H42q-14 0-14-14z"/><path stroke="#2745bd" stroke-width="5" d="M28 54h52M28 65h52"/>',
  stool: '<path fill="#f7b3ca" d="M0 0h120v120H0z"/><path d="M42 46 32 98M78 46l10 52M37 74h46" stroke="#c99a66" stroke-width="6" stroke-linecap="round"/><rect x="26" y="34" width="68" height="16" rx="7" fill="#16794a"/>',
  candles: '<path fill="#17191c" d="M0 0h120v120H0z"/><path fill="#fff3c4" d="M28 54h15v42H28zM52 40h15v56H52zM76 62h15v34H76z"/><path fill="#f8b62b" d="M35 32q9 11 0 18-9-7 0-18zm24-14q9 11 0 18-9-7 0-18zm24 22q9 11 0 18-9-7 0-18z"/>',
  jumper: '<path fill="#f8b62b" d="M0 0h120v120H0z"/><path fill="#b0300c" d="M46 28h28l22 13 6 45-14 3-7-29v36H39V60l-7 29-14-3 6-45z"/><path d="M48 29q12 11 24 0" stroke="#7b1832" stroke-width="5" fill="none"/><path d="M39 90h42" stroke="#7b1832" stroke-width="5"/>',
  can: '<path fill="#f2542d" d="M0 0h120v120H0z"/><path d="M44 58 18 38M46 50q20-32 42-4M88 54q18 14 0 30" stroke="#17191c" stroke-width="6" stroke-linecap="round" fill="none"/><path fill="#8ecbf5" d="M44 50h44l5 44H39z"/><path d="m11 45 12-14" stroke="#17191c" stroke-width="6" stroke-linecap="round"/>',
  jam: '<path fill="#d4e7dc" d="M0 0h120v120H0z"/><path fill="#7b1832" d="M34 46h52v42q0 8-8 8H42q-8 0-8-8z"/><path fill="#f2542d" d="M34 28h52v14H34z"/><path fill="#fff" d="M34 56h52v24H34z"/><path d="M44 65h32M44 72h20" stroke="#17191c" stroke-width="3"/>',
}[name]}</svg>`;
