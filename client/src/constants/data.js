// constants/data.js
// ─── Open/Closed Principle ───────────────────────────────────────────────────
// All portfolio content lives here. To update the site, edit THIS file only.
// Components are closed for modification but open for extension via this data.

export const HERO = {
  badge: 'Available for Internship',
  name: 'Aayushi Bansal',
  firstName: 'Aayushi',
  lastName: 'Bansal',
  role: ['MERN-Stack Developer', 'UI/UX Designer', 'Problem Solver'],
  bio: `Pre-final year student at IIITA building robust, scalable web apps and intuitive UIs.
        Passionate about clean architecture, intuitive design, and solving real problems
        with elegant code.`,
  stats: [
    { num: '6+',  label: 'Projects Built' },
    { num: '2+',  label: 'Years Coding'   },
    { num: '3',   label: 'Tech Clubs'     },
  ],
  socials: [
    { id: 'github',   href: 'https://github.com/Aayushinba17',          label: 'GitHub'   },
    { id: 'linkedin', href: 'https://www.linkedin.com/in/aayushinba17/', label: 'LinkedIn' },
  ],
};

export const ABOUT = {
  paragraphs: [
    `I'm a pre-final year student at IIITA with a deep passion for building things for the web.
     My work spans backend API design, database architecture, and crafting beautiful
     UIs — all in one cohesive system. I love the full stack.`,
    `Outside code, you'll find me exploring competitive programming, contributing to
     open-source projects, or sketching UI concepts in Figma. I believe great software
     is a blend of engineering discipline and creative vision.`,
  ],
  skills: [
    { icon: '⚛️', name: 'React.js',     type: 'Frontend Library',  level: 85 },
    { icon: '🟢', name: 'Node.js',      type: 'Runtime',            level: 80 },
    { icon: '🚂', name: 'Express.js',   type: 'Backend Framework',  level: 78 },
    { icon: '🍃', name: 'MongoDB',      type: 'Database',           level: 75 },
    { icon: '🐘', name: 'PostgreSQL',   type: 'Database',           level: 65 },
    { icon: '🔷', name: 'TypeScript',   type: 'Language',           level: 70 },
    { icon: '🐍', name: 'Python',       type: 'Language',           level: 72 },
    { icon: '⚙️', name: 'C++',         type: 'Language',           level: 80 },
    { icon: '🎨', name: 'Figma',        type: 'Design Tool',        level: 82 },
    { icon: '🚀', name: 'Next.js',      type: 'Full-stack Framework', level: 68 },
    { icon: '🐙', name: 'Git',          type: 'Version Control',    level: 85 },
    { icon: '🌐', name: 'REST APIs',    type: 'Architecture',       level: 80 },
  ],
};

export const EXPERIENCES = [
  {
    id: 'exp-1',
    num: '01',
    period: 'Dec 2025 — April 2026',
    title: 'DESIS Ascend Educare Mentee',
    org: 'DE Shaw India Pvt. Ltd.',
    tags: ['Full-Stack', 'Mentorship', 'System Design'],
    desc: `Selected for a highly competitive mentorship program focused on software
           development and industry best practices. Completed projects in full-stack
           development, code reviews, and technical workshops led by DE Shaw engineers.`,
  },
  {
    id: 'exp-2',
    num: '02',
    period: 'Oct 2025 — Present',
    title: 'Member — Design Wing',
    org: 'Google Developer Groups, IIITA',
    tags: ['UI/UX', 'Figma', 'Branding'],
    desc: `Design UI mockups for student startup pitches and event branding materials.
           Bridge the gap between design and development, ensuring smooth
           handoffs and maintaining a consistent design language across all club projects.`,
  },
  {
    id: 'exp-3',
    num: '03',
    period: 'Oct 2025 — Present',
    title: 'Member — Design Wing',
    org: 'Club Of Professionals, IIITA',
    tags: ['Design', 'Events', 'Community'],
    desc: `Create UI mockups and visual assets for professional events and student
           startup pitches. Collaborate with developers to translate designs into
           functional interfaces, bridging the gap between design and engineering.`,
  },
];

export const PROJECTS = [
  {
    id: 'proj-1',
    num: '01',
    year: '2025',
    tags: ['Python', 'FastAPI', 'Next.js', 'MongoDB Atlas', 'Vercel'],
    title: 'InsightLedger+',
    tagline: 'AI-Powered Finance Tracker',
    desc: `A full-stack financial intelligence platform with AI-powered insights.
           Features JWT auth, real-time data sync, interactive charts, and a
           clean dashboard interface. Built for scale with MongoDB Atlas.`,
    link: 'https://github.com/navyabalaji/InsightLedger',
    github: 'https://github.com/navyabalaji/InsightLedger',
    featured: true,
  },
  {
    id: 'proj-2',
    num: '02',
    year: '2025',
    tags: ['React', 'TypeScript', 'WebRTC', 'Electron', 'Node.js', 'PostgreSQL'],
    title: 'GlyphConnect',
    tagline: 'Secure Remote Desktop Platform',
    desc: `A cross-platform Electron app enabling peer-to-peer screen sharing and remote control 
           via WebRTC. Features AES-256-GCM end-to-end encryption, a custom Node.js signaling 
           server, and robust JWT + OAuth2 authentication.`,
    link: 'https://github.com/Aayushinba17/GlyphConnect',
    github: 'https://github.com/Aayushinba17/GlyphConnect',
    featured: true,
  },
  {
    id: 'proj-3',
    num: '03',
    year: '2024',
    tags: ['PostgreSQL', 'Prisma', 'Node.js', 'React'],
    title: 'Student OS',
    tagline: 'Academic Resource Management System',
    desc: `A custom OS-inspired platform for students, built with PostgreSQL and
           Prisma ORM. Features a unified interface for managing academic resources,
           scheduling, notes, and peer collaboration tools.`,
    link: '#',
    github: '#',
    featured: false,
  },
  {
    id: 'proj-4',
    num: '04',
    year: '2024',
    tags: ['C++', 'ECS', 'Game Dev', 'DOD', 'Templates'],
    title: 'ECS Game Engine',
    tagline: 'High-Performance C++ Engine Core',
    desc: `A high-performance Entity-Component-System game engine core in C++.
           Showcases Data-Oriented Design, cache-friendly sparse sets, and advanced
           template metaprogramming for maximum runtime performance.`,
    link: 'https://github.com/Aayushinba17/ECS-Engine-Game',
    github: 'https://github.com/Aayushinba17/ECS-Engine-Game',
    featured: false,
  },
];

export const CONTACT = {
  tagline: `Got an internship opportunity, a project idea, or just want to chat
            about tech? I'm always happy to connect — drop me a message!`,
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
      display: 'leetcode.com/Aayushi71',
      href: 'https://leetcode.com/Aayushi71/',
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

export const FOOTER = {
  copy: '© 2026 Aayushi Bansal. Built with passion.',
  stack: 'React · Node.js · MongoDB',
};