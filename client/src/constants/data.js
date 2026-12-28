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
    "I build full-stack applications and experiment with machine learning. For recFusion, I compared eight models to see which ones ranked movies most accurately for each user.",
    "I practice data structures and algorithms in C++. In my game engine, I used sparse sets to look up an entity’s components while keeping them close together in memory.",
  ],
  skills: [
    ['C++', 'cplusplus', 'I used sparse sets to map entity IDs to packed component arrays in the game engine.'],
    ['Python', 'python', 'I use Python to compare recommendation models, analyze annual reports and build tools for Aegis.'],
    ['TypeScript', 'typescript', 'I model session state and the messages exchanged between desktop clients in GlyphConnect.'],
    ['React', 'react', 'I built the GlyphConnect desktop interface and the analytics dashboard for InsightLedger+.'],
    ['Node.js', 'nodedotjs', 'The GlyphConnect signaling server connects peers before they start sharing screens.'],
    ['FastAPI', 'fastapi', 'I exposed company scores, comparisons and industry rankings through 13 REST endpoints.'],
    ['PostgreSQL', 'postgresql', 'I used PostgreSQL for remote session records and to persist Aegis’s sandbox data.'],
    ['MongoDB', 'mongodb', 'I store extracted annual report insights alongside financial metrics in MongoDB Atlas.'],
    ['Electron', 'electron', 'I packaged the remote desktop client as a cross-platform app with screen sharing and recording.'],
    ['WebRTC', 'webrtc', 'I separated screen sharing and file transfer so users can send a file while a session is running.'],
    ['Jupyter', 'jupyter', 'I compared eight movie recommendation models using experiments and plots in Jupyter notebooks.'],
    ['Streamlit', 'streamlit', 'I built a chat interface where users can review and approve proposed updates before Aegis acts.'],
    ['CMake', 'cmake', 'I configured the C++20 build for the engine demo, including its movement, combat and rendering systems.'],
    ['Gemini', 'googlegemini', 'I used Gemini to extract structured insights from annual reports for InsightLedger+.'],
    ['Git', 'git', 'I use Git to manage changes across projects. I also merged seven pull requests during GirlScript Summer of Code.'],
    ['Figma', 'figma', 'I design interface mockups and visual assets for campus events and student startup pitches.'],
  ],
};

export const EXPERIENCES = [
  {
    id: 'exp-1',
    period: 'Dec 2025 – Apr 2026',
    title: 'DESIS Ascend Educare Mentee',
    org: 'D. E. Shaw & Co.',
    desc: 'I was selected among the top 35 second-year participants from over 15,000 applicants. I worked through engineering problems with mentors in sessions on system architecture, databases and financial technology.',
    skills: ['C++', 'Data structures', 'System architecture', 'DBMS'],
  },
  {
    id: 'exp-2',
    period: 'Oct 2025 – Present',
    title: 'Design Wing Member',
    org: 'Google Developer Groups, IIITA',
    desc: 'I designed visual identities and digital campaigns for more than five tech initiatives. I also create interface mockups for student startup pitches.',
    skills: ['Figma', 'UI design', 'Brand identity'],
  },
  {
    id: 'exp-3',
    period: 'Oct 2025 – Present',
    title: 'Design Wing Executive',
    org: 'Club of Professionals, IIITA',
    desc: 'I led visual design and digital outreach for more than seven campus events, creating a consistent visual identity across event materials.',
    skills: ['Adobe Creative Suite', 'Event design', 'Digital outreach'],
  },
];

export const PROJECTS = [
  {
    id: 'glyph',
    screenshots: [
      { src: '/projects/guest.webp', caption: 'Remote access dashboard' },
      { src: '/projects/glyph.webp', caption: 'Sign-in screen' },
    ],
    title: 'GlyphConnect',
    category: 'Desktop application',
    tags: ['Electron', 'React', 'TypeScript', 'WebRTC', 'Node.js', 'PostgreSQL'],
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
    screenshots: [
      { src: '/projects/company.webp', caption: 'ITC company analysis' },
      { src: '/projects/ledger.webp', caption: 'Research homepage' },
    ],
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
    screenshots: [
      { src: '/projects/approval.webp', caption: 'Reviewing a placement update in the sandbox' },
    ],
    title: 'Aegis',
    category: 'Developer tools',
    tags: ['Python', 'Streamlit', 'MCP', 'PostgreSQL'],
    desc: 'An assistant that tracks job applications and asks for approval before sensitive actions in a sandbox.',
    github: 'https://github.com/Aayushinba17/Aegis',
    steps: [
      ['Request', 'The browser and terminal clients can send requests to the same set of MCP tools.'],
      ['Policy check', 'Each client checks the requested action against its tool policy before dispatching the call.'],
      ['Services', 'Three PostgreSQL-backed services handle placement tracking, sandbox email and calendar data.'],
    ],
  },
  {
    id: 'fusion',
    screenshots: [
      { src: '/projects/06-37-0.webp', caption: 'Recommendation models compared by NDCG@10' },
      { src: '/projects/06-33-0.webp', caption: 'BPR training loss and validation performance' },
      { src: '/projects/06-16-0.webp', caption: 'Latent factors, ranking quality and training time' },
    ],
    title: 'recFusion',
    category: 'Machine learning',
    tags: ['Python', 'Jupyter', 'SVD', 'BPR'],
    desc: 'I compared eight movie recommendation models across 492 users, from popularity baselines to matrix factorization.',
    github: 'https://github.com/Aayushinba17/recFusion',
    steps: [
      ['Baseline', 'The first model ranks items by popularity to establish a reference for the other approaches.'],
      ['Filtering', 'Separate notebooks explore recommendations based on item features and patterns in user interactions.'],
      ['Ranking', 'Later experiments explore matrix factorization and Bayesian Personalized Ranking.'],
    ],
  },
  {
    id: 'engine',
    screenshots: [
      { src: '/projects/ecs-spawn.webp', caption: 'System registration and entity creation' },
      { src: '/projects/ecs-tick.webp', caption: 'Final simulation frame and player state' },
    ],
    title: 'ECS Game Engine',
    category: 'Systems programming',
    tags: ['C++20', 'CMake', 'ECS', 'Sparse sets'],
    desc: 'A C++ game engine that uses sparse sets to store components and update entities efficiently.',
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
