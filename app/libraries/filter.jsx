'use client';

import { useState } from 'react';

/** Hides the libraries that don't match. The rows are plain HTML from the server, so it works on those. */
export default function Filter({ total }) {
  const [count, setCount] = useState(total);
  const filter = event => {
    const text = event.target.value.trim().toLowerCase();
    let left = 0;
    for (const section of document.querySelectorAll('[data-group]')) {
      const rows = [...section.querySelectorAll('li')], before = left;
      for (const row of rows) left += !(row.hidden = !`${section.dataset.group} ${row.textContent}`.toLowerCase().includes(text));
      section.hidden = left === before;
    }
    setCount(left);
  };
  return (
    <div className="sift">
      <label htmlFor="sift">Find a library</label>
      <input id="sift" type="search" autoComplete="off" placeholder="A name, a platform or a licence" onChange={filter} />
      <p role="status">{count ? `${count.toLocaleString('en')} ${count === 1 ? 'library' : 'libraries'}` : 'None match. Try a shorter word.'}</p>
    </div>
  );
}
