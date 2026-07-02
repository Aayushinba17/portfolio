// constants/config.js
// ─── All environment-sensitive config in one place ────────────────────────────

const config = {
  api: {
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    contactEndpoint: '/api/contact',
  },
  emailjs: {
    // Legacy EmailJS approach (replace with backend Nodemailer for production)
    serviceId:  import.meta.env.VITE_EMAILJS_SERVICE_ID  || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey:  import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || '',
  },
  nav: {
    links: [
      { label: 'Home',       href: '#home'       },
      { label: 'About',      href: '#about'      },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects',   href: '#projects'   },
      { label: 'Contact',    href: '#contact'    },
    ],
    cta: { label: 'Resume ↓', href: '/Aayushi_Resume.pdf' },
  },
};

export default config;