// // components/Contact/ContactChannels.jsx
// // ─── Single Responsibility: renders social/email channel links only ────────────

// import React from 'react';
// import { CONTACT } from '../../constants/data';

// // Icon map — no external dependency, keeps bundle small
// const ICONS = {
//   linkedin: (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//       <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
//       <rect x="2" y="9" width="4" height="12"/>
//       <circle cx="4" cy="4" r="2"/>
//     </svg>
//   ),
//   github: (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//       <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
//     </svg>
//   ),
//   twitter: (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//       <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
//     </svg>
//   ),
//   mail: (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//       <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
//       <polyline points="22,6 12,13 2,6"/>
//     </svg>
//   ),
// };

// export default function ContactChannels() {
//   return (
//     <div className="contact-channels">
//       {CONTACT.channels.map((ch) => (
//         <a
//           key={ch.id}
//           href={ch.href}
//           className="channel-link"
//           target={ch.href.startsWith('mailto') ? '_self' : '_blank'}
//           rel="noreferrer"
//         >
//           <div className="channel-icon">{ICONS[ch.icon]}</div>
//           <div className="channel-info">
//             <span className="label">{ch.label}</span>
//             {ch.display}
//           </div>
//         </a>
//       ))}
//     </div>
//   );
// }





// components/Contact/ContactChannels.jsx
// ─── Single Responsibility: renders social/email channel links only ────────────

import React from 'react';
import { CONTACT } from '../../constants/data';

// Icon map
const ICONS = {
  linkedin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  github: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
    </svg>
  ),
  mail: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),

  // ── New Coding Profiles ─────────────────────────────────────
  codechef: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF9800" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 8h8v8H8z"/>
    </svg>
  ),

  codeforces: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E88E5" strokeWidth="1.8">
      <path d="M3 9l9-5 9 5v6l-9 5-9-5z"/>
      <path d="M12 22v-8"/>
    </svg>
  ),

  leetcode: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFA116" strokeWidth="1.8">
      <path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/>
      <rect x="7" y="10" width="10" height="8" rx="1"/>
    </svg>
  ),
};

export default function ContactChannels() {
  return (
    <div className="contact-channels">
      {CONTACT.channels.map((ch) => (
        <a
          key={ch.id}
          href={ch.href}
          className="channel-link"
          target={ch.href.startsWith('mailto') ? '_self' : '_blank'}
          rel="noreferrer"
        >
          <div className="channel-icon">{ICONS[ch.icon]}</div>
          <div className="channel-info">
            <span className="label">{ch.label}</span>
            {ch.display}
          </div>
        </a>
      ))}
    </div>
  );
}