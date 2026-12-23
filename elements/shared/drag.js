// Follows one finger or the mouse from press to release.
const drag = (el, move, start, end) => el.addEventListener('pointerdown', down => {
  if (down.button || start?.(down) === false) return;
  el.setPointerCapture(down.pointerId); let last = down;
  // Safari doesn't say where the pointer was when it let go, so keep the last place.
  const go = event => move(last = event, down), stop = () => { el.removeEventListener('pointermove', go); end?.(last); };
  el.addEventListener('pointermove', go);
  el.addEventListener('lostpointercapture', stop, { once: true });
});
