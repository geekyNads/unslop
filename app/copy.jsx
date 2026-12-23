'use client';

import { useState } from 'react';

export default function Copy({ text, children }) {
  const [done, setDone] = useState(false);
  return <button type="button" className="u-btn main" onClick={() => navigator.clipboard.writeText(text).then(() => setDone(true))}>{done ? 'Copied' : children}</button>;
}
