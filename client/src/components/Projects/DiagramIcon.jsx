import React from 'react';

const shapes = {
  glyph: [
    'M8 8h32v9H8zM8 21h32v9H8zM8 34h32v9H8zM13 12h1m-1 13h1m-1 13h1M20 12h14M20 25h14M20 38h14',
    'M5 7h38v27H5zM24 34v7m-8 0h16M19 15l-6 6 6 6m10-12 6 6-6 6m-3-13-4 14',
    'M5 12h14l5 5h19v23H5zM5 12V8h14l5 4h16v5M15 28h18m-5-5 5 5-5 5',
  ],
  ledger: [
    'M11 5h18l9 9v29H11zM29 5v10h9M17 22h14M17 28h14M17 34h9',
    'M7 41V7m0 34h35M15 34V23m9 11V15m9 19V24M14 15l10-9 9 8 9-8',
    'M7 41V29h10v12zM19 41V10h10v31zM31 41V21h10v20zM24 3v2',
  ],
  aegis: [
    'M5 7h38v34H5zM5 15h38M11 11h1m4 0h1M13 22l6 6-6 6m11 0h10',
    'M24 4 7 10v12c0 10 8 17 17 22 9-5 17-12 17-22V10zM16 23l6 6 11-12',
    'M10 12a14 6 0 1 0 28 0 14 6 0 1 0-28 0v24a14 6 0 0 0 28 0V12M10 24a14 6 0 0 0 28 0',
  ],
  fusion: [
    'M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z',
    'M6 7h36L28 24v14l-8 4V24zM14 14h20',
    'M6 10h36M6 24h36M6 38h36M13 5v10M34 19v10M22 33v10',
  ],
  engine: [
    'M24 4 6 14v20l18 10 18-10V14zM6 14l18 10 18-10M24 24v20',
    'M6 6h15v15H6zM27 6h15v15H27zM6 27h15v15H6zM27 27h15v15H27z',
    'M8 23a16 16 0 0 1 28-10l4 5m0-9v9h-9M40 25a16 16 0 0 1-28 10l-4-5m0 9v-9h9',
  ],
};

export default function DiagramIcon({ project, index }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={shapes[project][index]} />
    </svg>
  );
}
