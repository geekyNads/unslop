// Plays one note. Browsers only allow sound after the first press.
let audio;
const note = (hz, { length = .6, loud = .22, kind = 'triangle', at } = {}) => {
  audio ??= new AudioContext(); if (audio.state === 'suspended') audio.resume();
  const start = at ?? audio.currentTime, tone = new OscillatorNode(audio, { type: kind, frequency: hz }), volume = new GainNode(audio, { gain: 0 });
  volume.gain.setValueAtTime(0, start); volume.gain.linearRampToValueAtTime(loud, start + .008); volume.gain.exponentialRampToValueAtTime(.0001, start + length);
  tone.connect(volume).connect(audio.destination); tone.start(start); tone.stop(start + length);
  return tone;
};
