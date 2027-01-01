/** Keeps a choice in this browser. With cookies blocked, storage throws and the choice just isn't remembered. */
export const remember = (key, value) => { try { if (value) localStorage.setItem(key, value); return localStorage.getItem(key); } catch {} };
