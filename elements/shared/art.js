// Stand-in pictures drawn from a number. Replace art(2) with the address of a real photo.
const art = (n, w = 400, h = 300) => {
  const [sky, sun, far, mid, near] = [['#8ecbf5', '#fff3c4', '#5f9fc9', '#2c6f8f', '#17435a'], ['#f8b62b', '#f2542d', '#c8622a', '#7b1832', '#3c0f1f'], ['#f7b3ca', '#fff', '#c76a8c', '#7b1832', '#40101f'], ['#d4e7dc', '#f8b62b', '#7fb596', '#16794a', '#0c4329'], ['#2745bd', '#f8b62b', '#1c348f', '#122466', '#0a1540'], ['#fbe3c0', '#f2542d', '#9fb8a5', '#4c7a68', '#25463c']][n % 6];
  const at = k => ((n + 1) * 37 * k) % 100 / 100, x = 80 + at(3) * 240, y = 60 + at(7) * 60;
  const hill = (top, k, fill) => `<path fill="${fill}" d="M0 ${top + at(k) * 30}C${60 + at(k + 1) * 80} ${top - 50} ${150 + at(k + 2) * 60} ${top + 60} 240 ${top + 5}S${340} ${top - 40 - at(k) * 20} 400 ${top + 10}V300H0z"/>`;
  const scene = [
    () => hill(165, 2, far) + hill(205, 5, mid) + hill(250, 9, near),
    () => [[60, 90], [190, 60], [320, 100]].map(([px, top], i) => `<path fill="${i % 2 ? mid : far}" d="M${px - 130} 300 ${px + at(i + 2) * 30} ${top}l150 ${300 - top}z"/><path fill="#fff" d="M${px + at(i + 2) * 30} ${top}l22 32-14 8-10-9-10 12-12-10z"/>`).join('') + hill(245, 4, near),
    () => `<path fill="${mid}" d="M0 185h400v115H0z"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${x - 34 + i * 6}" y="${196 + i * 17}" width="${68 - i * 12}" height="6" fill="${sun}"/>`).join('')}<path fill="#fff" d="M${x > 200 ? 90 : 290} 112v80h-46zm6 14 34 66h-34z"/><path fill="${near}" d="M${x > 200 ? 36 : 236} 197h98l-14 20h-68z"/>`,
    () => [0, 1, 2, 3, 4, 5].map(i => { const top = 120 + at(i + 2) * 70, left = i * 70 - 8; return `<path fill="${[far, mid, near][i % 3]}" d="M${left} 300V${top}l36-30 36 30v${300 - top}z"/>${[0, 1, 2].map(j => `<path fill="${sun}" d="M${left + 16} ${top + 14 + j * 42}h14v20h-14zm26 0h14v20h-14z"/>`).join('')}`; }).join(''),
  ][(n + (n >> 2)) % 4]();
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"><path fill="${sky}" d="M0 0h400v300H0z"/><circle cx="${x}" cy="${y}" r="${26 + at(5) * 18}" fill="${sun}"/>${scene}</svg>`)}`;
};
