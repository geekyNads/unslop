// Draws at the real width, and again when that changes, so the text is never squashed.
const chart = (figure, tall, draw, rest) => {
  const svg = figure.querySelector('svg'), show = tips(figure, svg, rest);
  const paint = () => { svg.setAttribute('viewBox', `0 0 ${svg.clientWidth} ${tall}`); svg.innerHTML = draw(svg.clientWidth); show(); };
  svg.style.height = `${tall}px`; new ResizeObserver(paint).observe(svg);
  return paint;
};
// Round numbers for an axis that starts at nought.
const ticks = (most, about = 4) => { const rough = most / about, ten = 10 ** Math.floor(Math.log10(rough)), step = [1, 2, 2.5, 5, 10].map(n => n * ten).find(n => n >= rough); return Array.from({ length: Math.floor(most / step) + 1 }, (_, i) => i * step); };
