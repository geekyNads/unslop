// Each section of the library has one flat colour. deep is safe for text on white, tint sits behind the demos.
const inks = {
  vermilion: { field: '#f2542d', on: '#17191c', deep: '#b0300c', tint: '#ffd6c9' },
  cobalt: { field: '#2f55e0', on: '#ffffff', deep: '#2745bd', tint: '#d5dffe' },
  marigold: { field: '#f8b62b', on: '#17191c', deep: '#17191c', tint: '#ffe7a1' },
  pink: { field: '#f78fb3', on: '#17191c', deep: '#ab1c55', tint: '#fdd3e1' },
  green: { field: '#16794a', on: '#ffffff', deep: '#125f3a', tint: '#c9e8d5' },
  sky: { field: '#8ecbf5', on: '#17191c', deep: '#0d588e', tint: '#cde9fc' },
  lime: { field: '#c8dc4b', on: '#17191c', deep: '#17191c', tint: '#e8f0ac' },
  maroon: { field: '#7b1832', on: '#ffffff', deep: '#7b1832', tint: '#f0d0d8' },
  ink: { field: '#17191c', on: '#ffffff', deep: '#17191c', tint: '#dfe1e4' },
};

/** The colours of a section, as variables for a style attribute. */
export const paint = ink => Object.fromEntries(Object.entries(inks[ink]).map(([name, value]) => [`--${name}`, value]));

// On a home page tile a demo sits straight on the section's colour. If that colour is dark, the demo turns light on dark.
const onDark = ({ field, tint, deep }) => `:root{color-scheme:dark;--u-ink:#fff;--u-muted:${tint};--u-ground:color-mix(in srgb,${field},#000 30%);--u-panel:color-mix(in srgb,${field},#000 15%);--u-line:color-mix(in srgb,${field},#fff 30%);--u-edge:color-mix(in srgb,${field},#fff 60%);--u-accent:#fff;--u-accent-press:${tint};--u-on-accent:${deep};--u-mark:${tint};--u-tint:color-mix(in srgb,${field},#fff 22%)}`;

/**
 * The page a demo runs in. `field` puts it on the section's full colour, and `flow` keeps ordinary block layout.
 * autofocus waits until the demo is set up (see preview.jsx), or the page would jump to it on load.
 */
export function frame({ code, tokens, ink, field, flow, bleed }) {
  const { deep, tint, on, field: full } = inks[ink];
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>
@font-face{font-family:"Schibsted Grotesk Variable";font-weight:400 900;src:url(/schibsted-grotesk.woff2) format("woff2")}
${tokens}
${flow && !field ? '' : `:where(dialog[open]:not(:modal)){position:static;margin:0}:root{--u-accent:${deep};--u-accent-press:color-mix(in srgb,${deep},#000 35%);--u-tint:${tint};--u-mark:${full}}`}
${!field ? '' : bleed ? '#fit>div{height:100vh}' : on === '#ffffff' ? onDark(inks[ink]) : ':root{--u-muted:var(--u-ink);--u-edge:var(--u-ink)}'}
html{height:100%;background:${bleed ? '#fff' : field ? full : tint}}
body{display:grid;align-items:center;box-sizing:border-box;min-height:100%;margin:0;padding:${bleed ? 0 : field ? '20px' : 'clamp(16px,5vw,32px)'};font-family:var(--u-font);-webkit-text-size-adjust:none}
#fit{${flow ? '' : 'display:grid;gap:20px;justify-items:center;grid-template-columns:minmax(0,1fr);'}min-width:0}
</style><body><div id="fit">${code.replace(/ autofocus(?=[ >])/g, ' data-focus')}</div></body></html>`;
}

/**
 * Opens a demo's popover or dialog so there is something to look at, without taking focus.
 * Room for a popover that hangs below its button is made here, not in the demo's own code.
 */
export function openDemo(doc, selector, resize) {
  const el = doc.querySelector(selector);
  if (!el?.popover) {
    el?.setAttribute('open', '');
    doc.addEventListener('pointerdown', event => { if (!el?.contains(event.target)) el?.close?.(); }, { once: true, capture: true });
    return;
  }
  const style = x => doc.defaultView.getComputedStyle(x), { positionArea, positionAnchor } = style(el);
  const source = doc.querySelector(`[popovertarget="${el.id}"]`) ?? [...doc.querySelectorAll('a, button')].find(x => style(x).anchorName === positionAnchor);
  const hangs = /bottom/.test(positionArea);
  el.showPopover({ source });
  if (!source || !hangs) return;
  const fit = doc.getElementById('fit'), gap = parseFloat(style(el).marginTop) || 0;
  const room = source.getBoundingClientRect().bottom + gap + el.offsetHeight + 8 - fit.getBoundingClientRect().bottom;
  el.hidePopover();
  fit.style.marginBottom = `${Math.max(0, room)}px`;
  resize();
  el.showPopover({ source });
}
