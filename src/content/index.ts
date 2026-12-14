import type { CaseStudy, Cert, Edu, Job, Profile, Repo, SkillGroup, Stat } from './types'

export * from './types'

const work = (slug: string, alt: string) => ({ src: `/img/work/${slug}-1280.webp`, w: 1280, h: 640, alt })
const banner = (name: string, alt: string) => ({ src: `/img/repos/${name}.svg`, w: 1280, h: 320, alt })

export const profile: Profile = {
  name: 'MD Shakil Khan',
  shortName: 'Shakil',
  role: 'Full-Stack Software Engineer',
  roles: ['Full-Stack Software Engineer', 'Laravel & Spring Boot backends', 'React & Next.js frontends', 'Flutter mobile apps'],
  location: 'Dhaka, Bangladesh',
  email: 'khan.shakil.1414@gmail.com',
  phone: '+8801736928117',
  availability: 'Open to remote & relocation',
  tagline:
    'I design, build and ship web and mobile applications end to end: from database and APIs to polished frontends and apps in the stores.',
  summary: [
    "I'm a full-stack software engineer with 5+ years of experience building web and mobile applications with Laravel, Spring Boot, React, Next.js and Flutter.",
    "At CraftCode AI Limited I built SHC100, the e-commerce platform for Square Pharmaceuticals PLC, one of Bangladesh's largest pharmaceutical companies. It serves 300K+ active users across the web and Flutter apps on Google Play and the App Store.",
    'I also build industrial IoT dashboards, Spring Boot microservices and ERP modules, and before that delivered 100+ client websites for businesses in Bangladesh and abroad.',
    'I care about clean code, fast interfaces and the small details that make software feel finished, and I use AI coding agents daily to ship faster without lowering the bar.',
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shakilkhan19', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/shakilkhan1414', icon: 'github' },
    { label: 'Fiverr', href: 'https://www.fiverr.com/shakil_khan_19', icon: 'fiverr' },
    { label: 'Email', href: 'mailto:khan.shakil.1414@gmail.com', icon: 'mail' },
  ],
  cvUrl: '/cv/MD_Shakil_Khan_CV.pdf',
}

export const stats: Stat[] = [
  { value: 5, suffix: '+', label: 'Years building software' },
  { value: 300, suffix: 'K+', label: 'Active users on SHC100' },
  { value: 100, suffix: 'K+', label: 'App downloads' },
  { value: 100, suffix: '+', label: 'Client projects delivered' },
]

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open source' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export const featured: CaseStudy[] = [
  {
    slug: 'shc100',
    title: 'SHC100',
    client: 'Square Pharmaceuticals PLC',
    role: 'Software Engineer · CraftCode AI Limited',
    summary: 'A full-scale e-commerce platform for medicine, natural products, devices and crop care, on the web and in both app stores.',
    problem:
      "One of Bangladesh's largest pharmaceutical companies needed customers to order regular medicines and health products online, on any device.",
    built: [
      'Laravel web platform at shc100.squaregroup.com',
      'Flutter mobile apps published on Google Play and the Apple App Store',
      'Catalogue, cart, ordering and customer accounts shared across web and mobile',
    ],
    impact: ['300K+ active users across web and mobile', '100K+ app downloads'],
    stack: ['Laravel', 'PHP', 'Flutter', 'Dart', 'MySQL', 'REST API'],
    image: work('shc100', 'SHC100 web platform home page with medicine categories and an order banner'),
    device: 'browser',
    links: [{ label: 'Visit site', href: 'https://shc100.squaregroup.com' }],
    accent: 'cyan',
  },
  {
    slug: 'green-guard-ai',
    title: 'Green Guard AI',
    client: 'CraftCode AI Limited',
    role: 'Full-stack engineer · CraftCode AI Limited',
    summary: 'An industrial IoT energy and environmental monitoring platform with live sensor dashboards and remote equipment control.',
    problem:
      'Factories and greenhouses needed one place to watch energy use and environmental conditions, control equipment remotely and stay compliant.',
    built: [
      'Laravel REST API with JWT authentication, device synchronization and telemetry processing',
      'React + TypeScript dashboard with live gauges, energy analytics and a water & nutrient system view',
      'MQTT-based equipment control, alerts and escalation rules, and compliance reporting across zones and production lines',
    ],
    impact: ['Real-time monitoring and control from a single dashboard', 'Live gauges, equipment switches and a water & nutrient system view'],
    stack: ['Laravel', 'React', 'TypeScript', 'MQTT', 'JWT', 'IoT'],
    image: work('green-guard-ai', 'Green Guard AI dashboard showing temperature, humidity, pH and CO2 gauges and equipment switches'),
    device: 'browser',
    links: [],
    accent: 'green',
  },
  {
    slug: 'recruitment-system',
    title: 'Recruitment Management System',
    client: 'CraftCode AI Limited',
    role: 'Full-stack owner · CraftCode AI Limited',
    summary: 'A recruitment platform with AI-assisted candidate screening, explained fit scores and duplicate detection.',
    problem: 'HR teams needed one place to manage openings and screen candidates quickly.',
    built: [
      'Microservices backend in Spring Boot',
      'Responsive React frontend for jobs, candidates and screening',
      'React screens for jobs, candidates and AI-assisted screening (fit scores with reasons, duplicate detection)',
    ],
    impact: ['Full-stack ownership from service design to UI', 'Spring Boot microservices behind a responsive React UI'],
    stack: ['Spring Boot', 'Java', 'Microservices', 'React', 'REST API'],
    image: work('recruitment-system', 'Recruitment system AI screening screen ranking candidates by fit with explanations'),
    device: 'browser',
    links: [],
    accent: 'violet',
  },
  {
    slug: 'bookmate',
    title: 'BookMate',
    client: 'Personal product',
    role: 'Full-stack developer',
    summary: 'A student marketplace to buy, sell and swap textbooks, with exchange matching and a multi-vendor shop.',
    problem: 'Students overpay for textbooks they only need for one semester, while used copies sit unused.',
    built: [
      'Laravel 12 REST API with JWT authentication and an admin panel',
      'React 19 frontend with a marketplace, a multi-vendor shop and Google sign-in',
      '2-way and 3-way book exchange matching between students',
    ],
    impact: ['Live in a pilot in Rajshahi', 'Open source on GitHub'],
    stack: ['Laravel', 'React', 'Tailwind CSS', 'MySQL', 'JWT'],
    image: work('bookmate', 'BookMate home page: buy, sell or exchange your textbooks'),
    device: 'browser',
    links: [
      { label: 'Live site', href: 'https://bookmate.shakildev.com' },
      { label: 'Source', href: 'https://github.com/shakilkhan1414/bookmate' },
    ],
    accent: 'pink',
  },
]

export const repos: Repo[] = [
  {
    name: 'bookmate',
    title: 'BookMate',
    description: 'Student textbook marketplace: buy, sell & swap books with 2/3-way exchange matching, multi-vendor shop and admin panel.',
    stack: ['Laravel 12', 'React 19', 'Tailwind', 'MySQL'],
    banner: banner('bookmate', 'BookMate banner'),
    repoUrl: 'https://github.com/shakilkhan1414/bookmate',
    liveUrl: 'https://bookmate.shakildev.com',
  },
  {
    name: 'vaultx-finance-tracker',
    title: 'VaultX Finance Tracker',
    description: 'Offline-first personal finance tracker: wallets, transfers, debts, reports, heatmap and net-worth timeline.',
    stack: ['React 19', 'IndexedDB', 'Recharts', 'Tailwind'],
    banner: banner('vaultx-finance-tracker', 'VaultX Finance Tracker banner'),
    repoUrl: 'https://github.com/shakilkhan1414/vaultx-finance-tracker',
  },
  {
    name: 'tender-management-system',
    title: 'Tender Management System',
    description: 'Role-based tender workflow for members, reviewers and officers, with document uploads and email referrals.',
    stack: ['Laravel 9', 'React 18', 'MySQL', 'JWT'],
    banner: banner('tender-management-system', 'Tender Management System banner'),
    repoUrl: 'https://github.com/shakilkhan1414/tender-management-system',
  },
  {
    name: 'invento-inventory-pos',
    title: 'Invento Inventory & POS',
    description: 'Inventory and point-of-sale system: products, stock, POS checkout, payroll, expenses and a sales dashboard.',
    stack: ['Laravel 9', 'Vue 3', 'MySQL', 'JWT'],
    banner: banner('invento-inventory-pos', 'Invento Inventory & POS banner'),
    repoUrl: 'https://github.com/shakilkhan1414/invento-inventory-pos',
  },
  {
    name: 'movio',
    title: 'Movio',
    description: 'Movie & TV discovery with trailers, cast, similar titles and IMDb / Rotten Tomatoes ratings.',
    stack: ['React 18', 'TMDB API', 'Swiper', 'SCSS'],
    banner: banner('movio', 'Movio banner'),
    repoUrl: 'https://github.com/shakilkhan1414/movio',
  },
  {
    name: 'promptify',
    title: 'Promptify',
    description: 'Discover, create and share AI prompts with Google sign-in.',
    stack: ['Next.js 13', 'MongoDB', 'NextAuth', 'Tailwind'],
    banner: banner('promptify', 'Promptify banner'),
    repoUrl: 'https://github.com/shakilkhan1414/promptify',
  },
]

export const experience: Job[] = [
  {
    company: 'CraftCode AI Limited',
    title: 'Software Engineer',
    period: 'Nov 2023 – Present',
    location: 'Dhaka, Bangladesh',
    bullets: [
      "Built SHC100 for Square Pharmaceuticals PLC: a Laravel web platform and Flutter apps on Google Play and the App Store serving 300K+ active users (100K+ downloads).",
      'Built Green Guard AI, an industrial IoT monitoring platform: Laravel API with telemetry and MQTT control, React/TypeScript dashboard with analytics, alerts and compliance reporting.',
      'Engineered a Recruitment Management System end to end: Spring Boot microservices and a responsive React frontend.',
      'Extended a Laravel ERP and built the React frontend of a sales-process automation app.',
      'Use AI coding agents (Claude Code, OpenAI Codex, Devin) daily for scaffolding, refactoring, tests and review.',
    ],
  },
  {
    company: 'Self-Employed',
    title: 'Freelance Full-Stack Web Developer',
    period: 'Feb 2023 – Oct 2023',
    location: 'Remote',
    bullets: [
      'Delivered custom websites and web apps for international clients on Fiverr and for local businesses, from requirements to deployment and support.',
      'Designed and built BookMate, a textbook marketplace with a Laravel REST API and a React frontend.',
    ],
  },
  {
    company: 'Artsspy Agency',
    title: 'WordPress Developer',
    period: 'Oct 2021 – Jan 2023',
    location: 'Remote',
    bullets: [
      'Completed 100+ projects for clients in Bangladesh and abroad: business, e-commerce, blog, event and portfolio websites.',
      'Built mainly with WordPress plus several custom Laravel builds, owning the full client lifecycle.',
    ],
  },
]

export const education: Edu[] = [
  {
    degree: 'BSc in Computer Science & Engineering',
    school: 'American International University-Bangladesh (AIUB)',
    period: '2018 – 2022',
    detail: 'CGPA 3.63 / 4.00',
  },
]

export const certifications: Cert[] = [
  { title: 'Master Spring Boot 3 & Spring Framework 6 with Java', issuer: 'Udemy', year: '2025' },
  { title: 'Complete React & Next.js Course with AI-Powered Projects', issuer: 'Udemy', year: '2024' },
  { title: 'Flutter Mobile App Development', issuer: 'Udemy', year: '2024' },
  { title: 'Laravel & PHP Web Development', issuer: 'Udemy', year: '2023' },
]

export const skills: SkillGroup[] = [
  { group: 'Backend', items: ['Laravel', 'PHP', 'Spring Boot', 'Java', 'REST APIs', 'Microservices', 'JWT'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'] },
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Firebase'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'Redis'] },
  { group: 'DevOps & tools', items: ['Docker', 'Linux', 'Git', 'GitHub', 'Postman', 'WordPress'] },
  { group: 'AI tools', items: ['Claude Code', 'OpenAI Codex', 'Devin', 'Ollama'] },
]
