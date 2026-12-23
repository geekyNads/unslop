'use client';

import { useEffect, useRef } from 'react';

let seen = false; // the generic version is wiped away once a visit, not every time someone comes back to this page

/** The top of the home page, with a generic version of itself on top that can be dragged on and off. */
export default function Opening({ children }) {
  const box = useRef(null);
  useEffect(() => { seen = true; }, []);
  return (
    <div className={seen ? 'opening' : 'opening wipe'} ref={box}>
      {children}
      <div className="usual" inert aria-hidden="true" data-nosnippet="">
        <div className="label"><b>Generic</b></div>
        <small>✨ Introducing Components 2.0</small>
        <strong>Build Stunning Interfaces <em>10x Faster</em></strong>
        <p>Supercharge your workflow with beautifully crafted, production-ready components that seamlessly scale with your vision.</p>
        <div><span>Get Started Free →</span><span>▶ Watch Demo</span></div>
        <ul>
          <li><i>⚡</i><b>Lightning Fast</b>Optimized for blazing performance right out of the box.</li>
          <li><i>🎨</i><b>Beautiful Design</b>Pixel-perfect components your users will absolutely love.</li>
          <li><i>🚀</i><b>Built to Scale</b>From side project to enterprise, we’ve got you covered.</li>
        </ul>
      </div>
      <input type="range" min="0" max="100" defaultValue="93" aria-label="How much of the real page to show" onInput={event => box.current.style.setProperty('--at', `${event.target.value}%`)} />
      <i className="edge" />
    </div>
  );
}
