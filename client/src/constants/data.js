// constants/data.js
// ─── Open/Closed Principle ───────────────────────────────────────────────────
// All portfolio content lives here. To update the site, edit THIS file only.
// Components are closed for modification but open for extension via this data.

export const HERO = {
  badge: 'Available for Internship',
  firstName: 'Aayushi',
  lastName: 'Bansal',
  role: 'MERN-Stack Developer | UI/UX Designer',
  bio: `I build robust, scalable web applications using the MERN stack. Passionate
        about clean architecture, intuitive UI, and solving real problems with
        elegant code. Currently looking for summer internship opportunities.`,
  stats: [
    { num: '6+', label: 'Projects' },
    { num: '2+', label: 'Years' },
  ],
  cardSubtitle: 'Developer · Designer',
};

export const ABOUT = {
  paragraphs: [
    `I'm a sophomore at IIITA with a deep interest in building things
     for the web. My work spans backend API design, database architecture, and
     crafting pixel-perfect UIs — all in one cohesive system.`,
    `When I'm not coding, you'll find me exploring competitive programming,
     contributing to open-source projects, or sketching UI ideas in Figma.`,
  ],
  skills: [
    { icon: '⚛️', name: 'React.js',   type: 'Frontend Library'   },
    { icon: '🟢', name: 'Node.js',    type: 'Runtime'             },
    { icon: '🚂', name: 'Express.js', type: 'Backend Framework'   },
    { icon: '🍃', name: 'MongoDB',    type: 'Database'            },
    { icon: '🐙', name: 'Git',        type: 'Version Control'     },
    { icon: '🎨', name: 'Figma',      type: 'Design Tool'         },
  ],
};

export const EXPERIENCES = [
  {
    id: 'exp-1',
    period: 'Dec 2025 — April 2026',
    title: 'Desis Asecend Educare Mentee',
    org: 'DE Shaw India Pvt. Ltd.',
    desc: `Selected for a competitive mentorship program focused on software development
           and industry best practices. Completed projects in full-stack development,
           code reviews, and technical workshops.`,
  },
  {
    id: 'exp-2',
    period: 'Oct 2025 — Present',
    title: 'Member — Design Wing',
    org: 'Google Developer Groups, IIITA',
    desc: `Design UI mockups for student startup pitches and event branding.
           Bridge the gap between design and development within the team.`,
  },
  {
    id: 'exp-3',
    period: 'Oct 2024 — Present',
    title: 'Member — Design Wing',
    org: 'Club Of Professionals, IIITA',
    desc: `Design UI mockups for student startup pitches and event branding.
           Bridge the gap between design and development within the team.`,
  },
];

export const PROJECTS = [
  {
    id: 'proj-1',
    num: '01',
    tags: ['Python','FastAPI','NextJS','MongoDB Atlas','Vercel','Render'],
    title: 'InsightLedger+',
    desc: `A full-stack MERN application with JWT auth, real-time features via
           Socket.io, and a clean dashboard interface built with Tailwind CSS.`,
    link: 'https://github.com/navyabalaji/InsightLedger',
  },
  {
    id: 'proj-2',
    num: '02',
    tags: ['NextJS','PostgreSQL','WebRTC','WebSockets','Electron','FastAPI'],
    title: 'RDA',
    desc: `A cross-platform remote desktop and communication tool leveraging WebRTC and Electron for low-latency screen sharing, video, and P2P file transfers. Secured by Keycloak and powered by a FastAPI AI layer, it features live translation, automated transcripts, and real-time virtual backgrounds.`,
    link: 'https://github.com/Paarth-31/RDA',
  },
  {
    id: 'proj-3',
    num: '03',
    tags: ['postgreSQL','Prisma'],
    title: 'Student OS',
    desc: `A custom operating system for students, built with a PostgreSQL backend and Prisma ORM. It features a user-friendly interface for managing academic resources, scheduling, and collaboration tools.`,
    link: '#',
  },
  {
    id: 'proj-4',
    num: '04',
    tags: ['C++', 'ECS', 'Game Development'],
    title: 'ECS Game Engine Core',
    desc: `A high-performance Entity-Component-System (ECS) game engine core in C++. Showcases Data-Oriented Design (DOD), cache-friendly sparse sets, and advanced template metaprogramming.`,
    link: 'https://github.com/Aayushinba17/ECS-Engine-Game',
  },
];

export const CONTACT = {
  tagline: `Got an internship opportunity, a project idea, or just want to chat
            about tech? I'm always happy to connect. Drop me a message and I'll
            get back to you promptly.`,
  subjectOptions: [
    'Internship Opportunity',
    'Project Collaboration',
    'Freelance Work',
    'General Inquiry',
    'Other',
  ],
  channels: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      display: 'linkedin.com/in/Aayushi',
      href: 'https://www.linkedin.com/in/aayushinba17/',
      icon: 'linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      display: 'github.com/Aayushi',
      href: 'https://github.com/Aayushinba17',
      icon: 'github',
    },
    {
      id: 'codechef',
      icon: 'codechef',
      label: 'CodeChef',
      display: 'codechef.com/users/many_gnats_29',
      href: 'https://www.codechef.com/users/many_gnats_29'
    },
    {
      id: 'codeforces',
      icon: 'codeforces',
      label: 'Codeforces',
      display: 'codeforces.com/profile/aayushi_coder_17',
      href: 'https://codeforces.com/profile/aayushi_coder_17'
    },
    {
      id: 'leetcode',
      icon: 'leetcode',
      label: 'LeetCode',
      display: 'leetcode.com/Aayushi71',
      href: 'https://leetcode.com/Aayushi71/'
    },
    {
      id: 'email',
      label: 'Email',
      display: 'aayushinba07@gmail.com',
      href: 'mailto:aayushinba07@gmail.com',
      icon: 'mail',
    },
  ],
};

export const FOOTER = {
  // brand: 'YN.',
  copy: '© 2026 Aayushi. Crafted with love.',
  stack: 'Built with React · Node · MongoDB',
};