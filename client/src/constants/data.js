export const HERO = {
  badge: 'Open to software engineering roles',
  name: 'Aayushi Bansal',
  bio: "I’m a sixth-semester IT student at IIIT Allahabad. I build full-stack apps and recommendation models, and practice competitive programming in C++.",
  socials: [
    { id: 'github',   href: 'https://github.com/Aayushinba17',          label: 'GitHub'   },
    { id: 'linkedin', href: 'https://www.linkedin.com/in/aayushinba17/', label: 'LinkedIn' },
  ],
};

export const ABOUT = {
  paragraphs: [
    "I’m pursuing a B.Tech in Information Technology at IIIT Allahabad. I like working across the stack, from sketching a screen in Figma to designing the API and database behind it.",
    "I practice data structures and algorithms on LeetCode, Codeforces and CodeChef. In recFusion, I’ve been exploring how collaborative filtering and matrix factorization can improve recommendations.",
  ],
  skills: ['TypeScript', 'Python', 'C++', 'React', 'Electron', 'WebRTC', 'Node.js', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Git', 'Figma'],
};

export const EXPERIENCES = [
  {
    id: 'exp-1',
    period: 'Dec 2025 — April 2026',
    title: 'DESIS Ascend Educare Mentee',
    org: 'DE Shaw India Pvt. Ltd.',
    desc: "I worked on full-stack projects, reviewed code and attended technical workshops led by D. E. Shaw engineers.",
  },
  {
    id: 'exp-2',
    period: 'Oct 2025 — Present',
    title: 'Member — Design Wing',
    org: 'Google Developer Groups, IIITA',
    desc: "I design interface mockups for student startup pitches and create visual identities for campus events.",
  },
  {
    id: 'exp-3',
    period: 'Oct 2025 — Present',
    title: 'Member — Design Wing',
    org: 'Club Of Professionals, IIITA',
    desc: "I create event graphics and work with developers to turn student project mockups into working interfaces.",
  },
];

export const PROJECTS = [
  {
    id: 'glyph',
    title: 'GlyphConnect',
    category: 'Desktop application',
    tags: ['Electron', 'TypeScript', 'WebRTC', 'Node.js', 'PostgreSQL'],
    desc: 'Two people can share screens, control a remote desktop, exchange files and chat in a cross-platform app.',
    github: 'https://github.com/Aayushinba17/Parallax',
    steps: [
      ['Signaling', 'The Node.js server helps two clients establish a WebRTC connection.'],
      ['Session', 'The clients exchange screen and audio streams. A TURN relay handles connections that cannot go directly between peers.'],
      ['File transfer', 'A dedicated data channel carries files in chunks while the session continues.'],
    ],
  },
  {
    id: 'ledger',
    title: 'InsightLedger+',
    category: 'Equity research',
    tags: ['Python', 'FastAPI', 'React', 'Gemini', 'MongoDB Atlas'],
    desc: 'An equity research pipeline that analyzes annual reports and compares companies across the NIFTY 100.',
    github: 'https://github.com/Aayushinba17/InsightLedger',
    demo: 'https://insightledger.vercel.app/',
    steps: [
      ['Reports', 'The pipeline collects annual reports, extracts their text and prepares it for analysis.'],
      ['Analysis', 'Python computes financial ratios while Gemini extracts qualitative insights from the reports.'],
      ['Rankings', 'The system combines the two sets of results to compare peers and rank industries.'],
    ],
  },
  {
    id: 'aegis',
    title: 'Aegis',
    category: 'Developer tools',
    tags: ['Python', 'MCP', 'PostgreSQL'],
    desc: 'A personal assistant for tracking job applications and testing calendar and email workflows in a sandbox.',
    github: 'https://github.com/Aayushinba17/Aegis',
    steps: [
      ['Request', 'The browser and terminal clients can send requests to the same set of MCP tools.'],
      ['Policy check', 'Each client checks the requested action against its tool policy before dispatching the call.'],
      ['Services', 'Three PostgreSQL-backed services handle placement tracking, sandbox email and calendar data.'],
    ],
  },
  {
    id: 'fusion',
    title: 'recFusion',
    category: 'Machine learning',
    tags: ['Python', 'Jupyter', 'Recommendation systems'],
    desc: 'A series of experiments exploring how different recommendation models rank items for a user.',
    github: 'https://github.com/Aayushinba17/recFusion',
    steps: [
      ['Baseline', 'The first model ranks items by popularity to establish a reference for the other approaches.'],
      ['Filtering', 'Separate notebooks explore recommendations based on item features and patterns in user interactions.'],
      ['Ranking', 'Later experiments explore matrix factorization and Bayesian Personalized Ranking.'],
    ],
  },
  {
    id: 'engine',
    title: 'ECS Game Engine',
    category: 'Systems programming',
    tags: ['C++20', 'CMake', 'Sparse sets'],
    desc: 'A dependency-free entity-component system for games, with a focus on data layout and efficient iteration.',
    github: 'https://github.com/Aayushinba17/ECS-Engine-Game',
    steps: [
      ['Entities', 'Each entity has an ID that connects it to its components.'],
      ['Components', 'Type-specific pools use sparse sets to map IDs to densely packed component data.'],
      ['Systems', 'Systems can iterate over packed components to update game state with fewer jumps through memory.'],
    ],
  },
];

export const CONTACT = {
  tagline: "I’m open to software engineering opportunities and collaborations. You can reach me here or by email.",
  subjectOptions: [
    'Internship Opportunity',
    'Project Collaboration',
    'Freelance Work',
    'General Inquiry',
    'Other',
  ],
  channels: [
    {
      id: 'email',
      label: 'Email',
      display: 'aayushinba07@gmail.com',
      href: 'mailto:aayushinba07@gmail.com',
      icon: 'mail',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      display: 'linkedin.com/in/aayushinba17',
      href: 'https://www.linkedin.com/in/aayushinba17/',
      icon: 'linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      display: 'github.com/Aayushinba17',
      href: 'https://github.com/Aayushinba17',
      icon: 'github',
    },
    {
      id: 'leetcode',
      icon: 'leetcode',
      label: 'LeetCode',
      display: 'leetcode.com/u/Aayushi71',
      href: 'https://leetcode.com/u/Aayushi71/',
    },
    {
      id: 'codeforces',
      icon: 'codeforces',
      label: 'Codeforces',
      display: 'codeforces.com/aayushi_coder_17',
      href: 'https://codeforces.com/profile/aayushi_coder_17',
    },
    {
      id: 'codechef',
      icon: 'codechef',
      label: 'CodeChef',
      display: 'codechef.com/many_gnats_29',
      href: 'https://www.codechef.com/users/many_gnats_29',
    },
  ],
};
