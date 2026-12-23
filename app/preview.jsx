'use client';

import { useEffect, useRef, useState } from 'react';
import { frame, openDemo } from './frame';

export default function Preview({ title, code, show, height, ...look }) {
  const stage = useRef(null), iframe = useRef(null);
  const [near, setNear] = useState(false);

  // Demos run only near the screen. A page can hold dozens, and some draw constantly.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '400px' });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const box = stage.current, el = iframe.current;
    // On a phone a demo may be as short as its content, unless it opens something over the page.
    const least = innerWidth < 760 && !/<dialog|popover|position: fixed/.test(code) ? Math.min(height, 240) : height;
    const fit = () => {
      const doc = el.contentDocument, inner = doc?.getElementById('fit');
      if (!inner) return;
      const { paddingTop, paddingBottom } = el.contentWindow.getComputedStyle(doc.body);
      box.style.minHeight = `${Math.max(least, Math.ceil(inner.getBoundingClientRect().height + (parseFloat(inner.style.marginBottom) || 0) + parseFloat(paddingTop) + parseFloat(paddingBottom)))}px`;
    };
    const observer = new ResizeObserver(() => requestAnimationFrame(fit)); // after layout, or browsers report a loop
    // Sample links go nowhere, so don't let them scroll or reload the preview.
    const stopLinks = event => { if (event.target.closest('a')) event.preventDefault(); };
    const ready = () => {
      const doc = el.contentDocument, inner = doc?.getElementById('fit');
      if (!inner) return;
      observer.observe(inner);
      doc.addEventListener('click', stopLinks);
      doc.addEventListener('submit', event => { if ((event.submitter?.formMethod || event.target.method) !== 'dialog') event.preventDefault(); });
      if (show) openDemo(doc, show, fit);
      for (const button of doc.querySelectorAll('[data-focus]')) button.autofocus = true;
    };
    el.addEventListener('load', ready);
    if (el.contentDocument?.readyState === 'complete') ready();
    return () => { el.removeEventListener('load', ready); observer.disconnect(); };
  }, [near, code, show, height]);

  return (
    <div className="stage" ref={stage} style={{ minHeight: height }}>
      {near && <iframe ref={iframe} title={title} srcDoc={frame({ code, ...look })} />}
    </div>
  );
}
