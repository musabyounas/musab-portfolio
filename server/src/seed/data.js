/** Seed content for Muhammad Musab's portfolio. Edit here, then run `npm run seed:reset`. */
const profile = {
  name: 'Muhammad Musab',
  title: 'BS Computer Science Student · Aspiring Full Stack MERN & AI Developer',
  roles: ['Full Stack MERN Developer', 'React.js Developer', 'Node.js & Express Developer', 'Python & AI Enthusiast', 'Frappe/ERPNext Developer'],
  summary:
    'Motivated BS Computer Science student with a strong foundation in front-end and back-end web development. Skilled in building responsive and user-friendly web applications using HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB. Passionate about learning modern technologies, solving real-world problems, and developing scalable web solutions. Seeking an opportunity to apply technical skills and grow as a Full Stack MERN Developer.',
  about:
    'Motivated BS Computer Science student with a strong foundation in front-end and back-end web development. Skilled in building responsive and user-friendly web applications using HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB. Passionate about learning modern technologies, solving real-world problems, and developing scalable web solutions.\n\nI am currently training in the MERN stack at Qalam.IT, studying BS Computer Science at Virtual University of Pakistan, and building AERVIS, my own personal AI assistant, with Python and FastAPI. I document my learning and development journey publicly and aim to build my own software products that solve real-world problems.',
  location: 'Lahore, Pakistan',
  email: 'musabyounas686@gmail.com',
  phone: '+923193471998',
  whatsapp: '923341686292',
  socials: [
    { key: 'github', label: 'GitHub', url: 'https://github.com/musabyounas' },
    { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-musab-5a463b380/' },
    { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/frappe_devlop.s/' },
    { key: 'x', label: 'X', url: 'https://x.com/m_u_s_ab' },
    { key: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@frappe_devlop.s' },
  ],
  services: [
    { title: 'ERPNext Custom Print Formats', description: 'Professional print formats for invoices, vouchers, purchase documents and stock transactions, with dynamic layouts, conditional logic and automated calculations.' },
    { title: 'ERPNext DocType Customization', description: 'Custom fields, validations, workflows and business logic for Sales Order, Delivery Note, Sales Invoice, Purchase Order and Purchase Invoice.' },
    { title: 'Full Stack Web Development', description: 'Responsive, user-friendly web applications built with the MERN stack: MongoDB, Express.js, React.js and Node.js.' },
  ],
  stats: [{ label: 'ERPNext Projects Delivered', value: '50+' }],
  seo: {
    title: 'Muhammad Musab | Full Stack MERN Developer',
    description: 'Portfolio of Muhammad Musab, BS Computer Science student, MERN stack developer and AI enthusiast in Lahore, Pakistan.',
  },
};

const skills = [
  ['HTML', 'Frontend'], ['CSS', 'Frontend'], ['JavaScript (ES6+)', 'Frontend'], ['React.js', 'Frontend'],
  ['Responsive Web Design', 'Frontend'],
  ['Node.js', 'Backend'], ['Express.js', 'Backend'], ['REST APIs', 'Backend'],
  ['Python', 'Backend'], ['Jinja', 'Backend'], ['Frappe Framework', 'Backend'],
  ['MongoDB', 'Database'],
  ['Git', 'Tools'], ['GitHub', 'Tools'], ['Problem Solving', 'Soft Skills'],
].map(([name, category], i) => ({ name, category, order: i }));

const experience = [
  {
    role: 'MERN Stack Trainee',
    company: 'Qalam.IT',
    location: 'Lahore, Pakistan',
    startDate: '2026',
    endDate: '',
    current: true,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'Git', 'GitHub'],
    bullets: [
      'Training in full stack web development with the MERN stack: MongoDB, Express.js, React.js and Node.js.',
      'Building hands-on projects with REST APIs, authentication, database design and responsive React interfaces.',
      'Using Git and GitHub for version control and publishing work publicly as part of a documented learning journey.',
    ],
  },
  {
    role: 'Frappe/ERPNext Developer',
    company: 'LucrumX',
    location: 'Lahore, Pakistan',
    startDate: 'June 2025',
    endDate: '2026',
    current: false,
    tech: ['Python', 'JavaScript', 'Jinja', 'HTML', 'CSS', 'Frappe Framework', 'Git', 'GitHub'],
    bullets: [
      'Developed and customized ERPNext solutions using Python, JavaScript, Jinja, HTML, CSS, and the Frappe Framework to meet business requirements.',
      'Designed and implemented professional custom print formats for invoices, vouchers, purchase documents, stock transactions, and other ERPNext modules with dynamic layouts, conditional logic, and automated calculations.',
      'Customized standard ERPNext Doctypes including Sales Order, Delivery Note, Sales Invoice, Purchase Order, and Purchase Invoice by developing custom fields, validations, workflows, and business logic.',
      'Built scalable and maintainable ERPNext applications using Python, JavaScript, HTML, CSS, and Jinja, ensuring high performance and clean code practices.',
      'Worked closely with functional requirements to improve workflow automation, document accuracy, and overall business process efficiency.',
      'Utilized Git/GitHub for version control and collaborated on ERPNext development following industry best practices.',
    ],
  },
];

const education = [
  { degree: 'Bachelor of Science in Computer Science (BSCS)', institution: 'Virtual University of Pakistan', startYear: '2025', endYear: '', current: true, order: 0 },
  { degree: 'Intermediate', field: 'Information Technology (FA.IT)', startYear: '2022', endYear: '2024', order: 1 },
  { degree: 'Matriculation', field: 'Science in Computer Science', endYear: '2022', order: 2 },
];

const erp = ['ERPNext', 'Frappe', 'Python', 'Jinja'];
const erpProjects = [
  ['Frappe ERP Custom Print Format: Indus Floor Mills (IFM)', 'Custom print format built for Indus Floor Mills (IFM) on Frappe/ERPNext.'],
  ['Frappe ERP Custom Print Format: Mariab', 'Custom print format built for Mariab on Frappe/ERPNext.'],
  ['Frappe ERP Custom Print Format: Prod-Mariab', 'Custom print format built for the Prod-Mariab environment on Frappe/ERPNext.'],
  ['Frappe ERP Custom Print Format: Staging Shadab Textile', 'Custom print format built for the Staging Shadab Textile environment on Frappe/ERPNext.'],
  ['ERPNext DocType Customization', 'Customization of standard ERPNext DocTypes with custom fields, validations, workflows and business logic.'],
  ['Sales Order Customization', 'Custom fields, validations and business logic for the ERPNext Sales Order DocType.'],
  ['Delivery Note Customization', 'Custom fields, validations and business logic for the ERPNext Delivery Note DocType.'],
  ['Sales Invoice Customization', 'Custom fields, validations and business logic for the ERPNext Sales Invoice DocType.'],
  ['Purchase Order Customization', 'Custom fields, validations and business logic for the ERPNext Purchase Order DocType.'],
  ['Purchase Invoice Customization', 'Custom fields, validations and business logic for the ERPNext Purchase Invoice DocType.'],
].map(([title, summary], i) => ({
  title, summary, description: summary,
  category: title.includes('Print Format') ? 'ERPNext Print Formats' : 'ERPNext Customization',
  tech: erp, featured: false, order: i + 10,
}));

const projects = [
  {
    title: 'AERVIS: Personal AI Assistant',
    summary: 'A local-first, privacy-focused personal AI assistant: one unified intelligent assistant for conversations, memory, tasks and automation. In active development.',
    description: 'AERVIS is my long-term personal AI assistant project, inspired by the concept of JARVIS. The backend foundation is built with Python, FastAPI and SQLite, and includes conversation and message APIs, memory management APIs, an AI chat engine and automated tests. Planned: voice and wake word, tasks and notifications, file management and universal search, a desktop app (Tauri), a browser dashboard and an Android app.',
    category: 'AI & Python',
    tech: ['Python', 'FastAPI', 'SQLite', 'REST APIs', 'Pytest'],
    featured: true, order: 0,
  },
  {
    title: 'Command Center: MERN Portfolio',
    summary: 'This portfolio: a full-stack MERN site with an admin panel to manage projects, skills, certificates and messages.',
    description: 'A full-stack portfolio built with React (Vite), Tailwind CSS, Framer Motion, Node.js, Express and MongoDB. Includes JWT-secured admin panel, analytics, contact inbox with email notifications, a terminal-style hero and light/dark themes.',
    category: 'MERN',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/musabyounas',
    featured: true, order: 1,
  },
  {
    title: 'Teacher–Student Management System',
    summary: 'Web app for teacher registration and login, with per-teacher student records and full add / edit / delete management.',
    description: 'A web-based Teacher–Student Registration & Management System built as part of my practical web development learning. Supports multiple teacher accounts, student registration, and editing or deleting records, using Local Storage and Session Storage for persistence.',
    category: 'Frontend',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage', 'Session Storage'],
    featured: true, order: 2,
  },
  ...erpProjects.map((p, i) => ({ ...p, featured: i < 2 })),
];

const certificates = [
  { title: 'C++ Essentials 1', issuer: 'Cisco Networking Academy', order: 0 },
  { title: 'Certificate of Training: Active Learning', issuer: '1MAC UpSkill Center', order: 1 },
];

// No testimonials are seeded: the section stays hidden until you add a real one from /admin.
const testimonials = [];

module.exports = { profile, skills, experience, education, projects, certificates, testimonials };
