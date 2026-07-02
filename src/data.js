export const projects = [
  {
    id: 'poppy-polish',
    name: 'Poppy Polish',
    tag: 'Nail salon website',
    state: 'live',
    year: '2025 — ongoing',
    summary:
      'A site for a nail salon client — service gallery, booking flow, and a look built to feel boutique rather than templated.',
    stack: ['React', 'Vercel', 'Formspree / EmailJS'],
    highlights: [
      'Gallery of real client work, shot and optimized for web',
      'Booking form wired for direct email delivery',
      'Hardening in progress: honeypot, reCAPTCHA v3, CSP headers'
    ],
    links: [{ label: 'Visit site', href: 'https://poppypolish.vercel.app' }]
  },
  {
    id: 'manascomed',
    name: 'Manascomed',
    tag: 'Hospital management system',
    state: 'local',
    year: '2024',
    summary:
      'A locally-hosted system for streamlining hospital administrative and medical workflows — patient records, scheduling, and staff-facing admin tools.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
    highlights: [],
    links: [{ label: 'View code', href: 'https://github.com/samurakimura/Manascomed-Hospital-System' }]
  },
  {
    id: 'astral-haven',
    name: 'The Astral Haven',
    tag: 'Hotel management system',
    state: 'local',
    year: '2024',
    summary:
      'A locally-hosted hotel management system with a guest-facing booking portal and a multi-role staff dashboard.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    highlights: [],
    links: [{ label: 'View code', href: 'https://github.com/samurakimura/HotelSystem' }]
  },
  {
    id: 'unicon',
    name: 'Unicon Fire',
    tag: 'Business management system',
    state: 'build',
    year: '2025 — in progress',
    summary:
      "A full business management system I'm building for my dad's fire safety company — POS, invoicing, task management, and staff/client records, built to run the business day to day.",
    stack: ['React', 'Node.js', 'PostgreSQL', 'M-Pesa Daraja API', 'KRA eTIMS'],
    highlights: [
      'POS, invoicing, stock, and finance tracking in one system',
      'M-Pesa Daraja API for payments',
      'KRA eTIMS integration for compliant digital receipts',
      'Digital signer and staff/client management'
    ],
    links: [{ label: 'Visit site', href: 'https://unicon-fire.netlify.app' }]
  },
  {
    id: 'calconverter',
    name: 'Calconverter',
    tag: 'Calculator + unit converter',
    state: 'build',
    year: '2026',
    summary:
      'A mentoring exercise turned proper build — a chained calculator and a six-category unit converter using base-unit conversion patterns, on a PHP/MySQL backend.',
    stack: ['PHP', 'MySQL', 'Vanilla JS', 'XAMPP'],
    highlights: [],
    links: []
  }
];

export const experience = [
  {
    role: 'Freelance Full-Stack Developer',
    org: 'Self-employed',
    period: '2024 — present',
    points: [
      'Design and build management systems and websites end to end for real clients.',
      'Own the full stack — frontend, backend, database, and deployment.'
    ]
  },
  {
    role: 'CRM Administration Intern',
    org: 'Codefront Consultancy',
    period: 'Apr — Jul 2025',
    points: ['Administered and maintained CRM systems supporting client operations.']
  },
  {
    role: 'IT Support Intern',
    org: 'Micromart Africa Limited',
    period: '2024',
    points: ['Provided IT support across hardware, software, and internal systems.']
  },
  {
    role: 'Diploma, Computer Programming',
    org: 'Pan Africa Christian University (PAU), Nairobi',
    period: 'Final year — graduating 2026',
    points: ['Coursework spanning software engineering, databases, and systems design.']
  }
];
