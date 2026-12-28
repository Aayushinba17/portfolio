import React from 'react';

const paths = {
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  expand: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  external: 'M5 19 19 5M6 5h13v13',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M5 19 19 5',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
};

export default function Icon({ name, size = 20 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true };
  if (name === 'github') {
    return <svg {...props} fill="currentColor">
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.11-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.46-2.31 1.2-3.13-.12-.29-.52-1.48.12-3.09 0 0 .98-.31 3.2 1.2a11 11 0 0 1 5.82 0c2.22-1.51 3.2-1.2 3.2-1.2.64 1.61.24 2.8.12 3.09.75.82 1.2 1.86 1.2 3.13 0 4.46-2.72 5.43-5.31 5.73.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>
    </svg>;
  }
  if (name === 'linkedin') {
    return <svg {...props} fill="currentColor">
      <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM5 9h3v10H5zm1.5-5a1.8 1.8 0 1 0 .01 3.6 1.8 1.8 0 0 0-.01-3.6ZM10 9v10h3v-5.5c0-3 4-3.2 4 0V19h3v-6.2c0-5.1-5.3-4.8-7-2.4V9Z"/>
    </svg>;
  }
  return <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>;
}
