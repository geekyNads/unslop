// A stand-in recording worked out in code. Replace song().url with the address of a real file.
const song = (seconds = 24, rate = 11025) => {
  const data = new Float32Array(seconds * rate), tune = [0, 7, 12, 16, 12, 7, 5, 9, 12, 17, 12, 9, 7, 11, 14, 19, 14, 11, 0, 4, 7, 12, 7, 4];
  for (let i = 0; i < seconds * 4; i++) {
    const hz = 196 * 2 ** (tune[i % tune.length] / 12), from = i * rate / 4 | 0, loud = .1 + .22 * Math.abs(Math.sin(i / 11)) * (i % 24 < 20 ? 1 : .2);
    for (let k = 0; k < rate && from + k < data.length; k++) data[from + k] += loud * Math.exp(-k / rate * 5) * (Math.sin(k / rate * hz * 6.2832) + .4 * Math.sin(k / rate * hz * 12.5664));
  }
  const file = new DataView(new ArrayBuffer(44 + data.length * 2)), text = (at, word) => [...word].forEach((c, i) => file.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF'); file.setUint32(4, 36 + data.length * 2, true); text(8, 'WAVEfmt '); file.setUint32(16, 16, true); file.setUint16(20, 1, true); file.setUint16(22, 1, true);
  file.setUint32(24, rate, true); file.setUint32(28, rate * 2, true); file.setUint16(32, 2, true); file.setUint16(34, 16, true); text(36, 'data'); file.setUint32(40, data.length * 2, true);
  data.forEach((n, i) => file.setInt16(44 + i * 2, Math.max(-1, Math.min(1, n)) * 32767, true));
  // How loud each of n equal slices is, from 0 to 1.
  const slices = n => { const size = data.length / n, all = Array.from({ length: n }, (_, i) => { let most = 0; for (let k = i * size | 0; k < (i + 1) * size; k++) most = Math.max(most, Math.abs(data[k])); return most; }), top = Math.max(...all); return all.map(x => x / top); };
  return { seconds, slices, url: URL.createObjectURL(new Blob([file], { type: 'audio/wav' })) };
};
