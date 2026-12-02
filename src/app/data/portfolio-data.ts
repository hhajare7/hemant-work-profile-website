export type ProjectCategory = 'enterprise' | 'angular' | 'react' | 'fullstack' | 'javascript';
export type ProjectScope = 'live' | 'personal';

export interface Project {
  id: string;
  title: string;
  clientOrContext: string;
  role: string;
  period: string;
  category: ProjectCategory;
  projectScope: ProjectScope;
  summary: string;
  image: string;
  badge?: string;
  githubUrl?: string;
  liveUrl?: string;
  metrics: { label: string; value: string }[];
  architecturalHighlights: string[];
  techStack: string[];
  keyWins: string[];
  featured: boolean;
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  techUsed: string[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; highlight?: boolean; tag?: string }[];
}

export interface SpecialtyItem {
  id: string;
  title: string;
  shortDesc: string;
  icon: string;
  details: string;
  bullets: string[];
}

export const PROFILE_DATA = {
  name: 'Hemant Hajare',
  role: 'Frontend Engineer • Angular Specialist',
  badge: 'Available for Full-Time Roles & High-Impact Contracts',
  location: 'India',
  phone: '+91-7999765523',
  phoneTel: '+917999765523',
  phoneSecondary: '+91-9926575811',
  phoneSecondaryTel: '+919926575811',
  email: 'hhajare7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hemant-hajare-19074ba9',
  github: 'https://www.github.com/hhajare7',
  yearsOfExperience: 'Nearly 4 Years',
  summary:
    'Frontend Engineer with nearly 4 years of experience building enterprise SaaS applications, multi-tenant platforms, and analytics dashboards using modern Angular (v14–v21) and TypeScript. Demonstrated background delivering high-performance web systems across 20+ client tenants and an AI voice analytics platform (deputed to Pradhi AI). Experienced in RxJS, NgRx, Angular Signals, Standalone Components, dynamic Reactive Forms with custom validators, route-level lazy loading, interactive data visualization (D3.js), and robust functional testing.',
  stats: [
    { label: 'Experience', value: '4+ Yrs', detail: 'Enterprise SaaS & Web Platforms' },
    { label: 'Dynamic Forms', value: 'Dynamic', detail: 'Schema-Driven Nested FormArrays' },
    { label: 'Architecture', value: 'Multi-Tenant', detail: 'Isolated Client State & Custom Theming' },
    { label: 'State & Data', value: 'Reactive', detail: 'Signals, RxJS Streams & NgRx Store' },
    { label: 'UI Systems', value: 'Modular', detail: 'Reusable PrimeNG & Material Kits' },
  ],
};

export const SPECIALTIES_DATA: SpecialtyItem[] = [
  {
    id: 'communication',
    title: 'Communication Skills',
    shortDesc: 'Engineering leadership & cross-functional clarity',
    icon: 'briefcase',
    details:
      'Bridging technical specifications with business objectives. Experienced leading frontend sprint planning, writing shared API contracts, and collaborating with product designers and backend architects to ensure flawless implementation.',
    bullets: [
      'Authored standardized Swagger/REST API contracts, eliminating frontend-backend misalignment.',
      'Mentored junior engineers and conducted detailed code reviews focusing on clean architecture.',
      'Maintained comprehensive design system documentation and component playground examples.',
      'Active agile participant driving sprint grooming, estimation, and stakeholder demos.',
    ],
  },
  {
    id: 'understanding',
    title: 'Understanding Skills',
    shortDesc: 'Angular internals, reactive state & high performance',
    icon: 'code',
    details:
      'Deep architectural mastery across modern Angular (v14–v20+), Angular Signals, RxJS observable streaming, and reactive state management. Specializing in high-throughput enterprise systems with complex form structures and conversational analytics.',
    bullets: [
      'High-performance rendering strategies eliminating unnecessary view digest cycles.',
      'Constructed dynamic Reactive Forms with custom async validators and nested FormArray controls.',
      'Engineered interactive conversational analytics dashboards with D3.js (heatmaps, bar graphs, pie charts).',
      'Built chunk-based real-time browser audio recording & low-latency streaming pipelines.',
    ],
  },
  {
    id: 'management',
    title: 'Management Skills',
    shortDesc: 'Multi-tenant architecture & zero-downtime releases',
    icon: 'layers',
    details:
      'Architecting and scaling multi-tenant web systems serving 20+ enterprise clients. Managing tenant-specific state isolation, dynamic styling/theming, entity caching, and seamless major framework migrations.',
    bullets: [
      'Spearheaded Version 2.0 modernization across 20+ active tenants with zero downtime.',
      'Eliminated duplicate network requests using NgRx memoized selectors and entity caching.',
      'Standardized an enterprise reusable UI component library of 20+ PrimeNG components.',
      'Progressive framework upgrades across Angular versions ensuring modern TypeScript standards.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Angular & State Management',
    icon: 'fa-cubes',
    skills: [
      { name: 'Angular (v14–v21+)', highlight: true, tag: 'Core Expertise' },
      { name: 'Angular Signals', highlight: true, tag: 'Modern Reactivity' },
      { name: 'RxJS & Observables', highlight: true },
      { name: 'NgRx State Management', highlight: true },
      { name: 'Standalone Components', highlight: true },
      { name: 'Dynamic Reactive Forms' },
      { name: 'Custom Validators & FormArray' },
      { name: 'Performance Optimization', highlight: true },
    ],
  },
  {
    title: 'Languages & Core Web',
    icon: 'fa-code',
    skills: [
      { name: 'TypeScript', highlight: true, tag: 'Primary' },
      { name: 'JavaScript (ES6+)', highlight: true },
      { name: 'HTML5 Semantic Web' },
      { name: 'CSS3 & Modern CSS' },
      { name: 'SCSS / SASS' },
    ],
  },
  {
    title: 'UI Libraries & Design Systems',
    icon: 'fa-palette',
    skills: [
      { name: 'PrimeNG', highlight: true, tag: 'Enterprise' },
      { name: 'PrimeFlex' },
      { name: 'Tailwind CSS', highlight: true },
      { name: 'Angular Material' },
      { name: 'Bootstrap' },
      { name: 'React (Foundational)' },
    ],
  },
  {
    title: 'Architecture & Performance',
    icon: 'fa-layer-group',
    skills: [
      { name: 'Multi-Tenant Architecture', highlight: true, tag: 'Specialization' },
      { name: 'Route-Level Lazy Loading' },
      { name: 'Code Splitting & Bundle Tuning' },
      { name: 'Entity Caching & Memoization' },
      { name: 'Tenant-Specific Dynamic Theming' },
    ],
  },
  {
    title: 'APIs, Security & Data Viz',
    icon: 'fa-shield-halved',
    skills: [
      { name: 'RESTful API Integration' },
      { name: 'HTTP Client Interceptors', highlight: true },
      { name: 'Keycloak SSO & Session Refresh', highlight: true },
      { name: 'Role-Based Access Control (RBAC)' },
      { name: 'D3.js Data Visualization', highlight: true },
      { name: 'Interactive Heatmaps & Charts' },
    ],
  },
  {
    title: 'Tooling, Testing & Agile',
    icon: 'fa-screwdriver-wrench',
    skills: [
      { name: 'Angular CLI & Workspace' },
      { name: 'Git & Version Control' },
      { name: 'npm & Dependency Management' },
      { name: 'Functional & Manual Testing' },
      { name: 'Cross-Browser Compatibility' },
      { name: 'Jira & Agile Workflows' },
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'ai-voice-analytics',
    title: 'Conversational Voice AI & Analytics Platform',
    clientOrContext: 'Client: Pradhi AI (Enterprise Deputation)',
    role: 'Senior Frontend Developer ',
    period: 'Dec 2024 – May 2026',
    category: 'enterprise',
    projectScope: 'live',
    image: 'images/project-ai-analytics.jpg',
    badge: 'Popular',
    summary:
      'Delivered the client-side architecture for an enterprise multi-tenant AI voice analytics platform, featuring chunk-based audio streaming, dynamic workflow engines, and interactive D3.js analytics.',
    metrics: [
      { label: 'Architecture', value: 'Angular 20 & Signals' },
      { label: 'Audio Ingestion', value: 'Real-Time Chunked' },
      { label: 'Auth & Access', value: 'Keycloak & RBAC' },
    ],
    architecturalHighlights: [
      'Delivered client-side architecture for an enterprise multi-tenant AI voice analytics platform, supporting tenant-specific workflows, feature configurations, and dynamic business rules.',
      'Upgraded platform architecture to Angular 20, migrating from legacy NgModules to modular standalone components and adopting Angular Signals for reactive state and fine-grained change detection.',
      'Built an administrative management console for prompt and template management, custom business-rule configuration, agent administration, and Role-Based Access Control (RBAC).',
      'Implemented dynamic Reactive Forms with custom validators and FormArray controls for configurable tenant workflows, prompt templating, and metric definitions.',
      'Built chunk-based real-time browser audio recording and multi-format audio upload features, transmitting serialized audio chunks to backend endpoints for low-latency ingestion.',
      'Designed interactive conversational analytics dashboards using D3.js (call-metric heatmaps, agent comparison bar graphs, and sentiment pie charts) styled with Tailwind CSS.',
      'Integrated Keycloak for centralized enterprise authentication, automated session token refresh via Keycloak token lifecycle management, tenant-aware route guards, and global exception handling.',
    ],
    techStack: [
      'Angular 20',
      'TypeScript',
      'Angular Signals',
      'D3.js',
      'Tailwind CSS',
      'Keycloak (RBAC)',
      'Reactive Forms',
      'RxJS',
      'REST APIs',
    ],
    keyWins: [
      'Modernized platform to Angular 20 with standalone components and Angular Signals, drastically improving state reactivity and maintainability.',
      'Engineered chunked real-time browser audio recording & serialized multi-format audio uploads with low-latency backend ingestion.',
      'Built interactive D3.js dashboards with heatmaps, bar graphs, and pie charts providing real-time visibility into call metrics and agent performance.',
      'Architected dynamic FormArray template engine and admin console empowering non-technical admins to customize business rules and prompt templates.',
      'Implemented seamless Keycloak enterprise authentication with automated session token refresh and tenant-aware route protection.',
    ],
    featured: true,
  },
  {
    id: 'madina-apps',
    title: 'MADINA APPS — Multi-Tenant Web Platform',
    clientOrContext: 'Core Client Project (Payments & Member Portal)',
    role: 'Frontend Developer',
    period: '',
    category: 'enterprise',
    projectScope: 'live',
    image: 'images/project-tenant-portal.jpg',
    badge: 'Latest',
    summary:
      'Worked on core Angular enhancements and Version 2.0 modernization across multiple active tenants, implementing tenant state isolation, branding, multi-gateway payment processing and a 20+ reusable PrimeNG component design system.',
    metrics: [
      { label: 'Active Tenants', value: '15+' },
      { label: 'Reusable Components', value: '20+ Library' },
      { label: 'Faster Load Times', value: '25%-30%' },
    ],
    architecturalHighlights: [
      'Delivered Version 2.0 modernization across multiple active tenants with tenant-specific state isolation, dynamic branding, and modular routing.',
      'Refactored routing architecture with feature-based lazy loading and code splitting, cutting initial bundle sizes and accelerating view transitions.',
      'Integrated multi-gateway payment architecture supporting Stripe, PayPal/Braintree, Authorize.Net, Plaid ACH, and on-premise Tap2Pay POS hardware terminals.',
      'Optimized application state using NgRx and RxJS, eliminating duplicate network calls across views through entity caching and memoized selectors.',
      'Constructed an enterprise UI design system with 20+ reusable components using PrimeNG and PrimeFlex, standardizing interfaces across distributed teams.',
      'Developed client-side document export engines using jsPDF and SheetJS (XLSX) for automated year-end tax receipts and financial reconciliation reports.'
    ],
    techStack: ['Angular', 'NgRx', 'RxJS', 'PrimeNG', 'PrimeFlex', 'TypeScript', 'REST APIs', 'jsPDF / XLSX', 'Code Splitting'],
    keyWins: [
      'Modernized payment gateways and member portals across multiple tenants with zero downtime.',
      'Standardized frontend interfaces across distributed developer teams.',
      'Drastically improved portal responsiveness through route-level code splitting and reactive state caching.',
    ],
    featured: true,
  },
  {
    id: 'employee-management-system',
    title: 'EMS — Employee Management System',
    clientOrContext: 'Guava Trees Softech (Internal Org Platform)',
    role: 'Frontend Developer & Angular Specialist',
    period: '',
    category: 'angular',
    projectScope: 'live',
    image: 'images/project-5.svg',
    badge: 'Angular 20',
    summary:
      'Delivered core components and modernized routing for the organization\'s internal Employee Management System, upgrading from Angular 14/15 to Angular 20 using standalone components and a config-based routing architecture.',
    metrics: [
      { label: 'Modernization', value: 'Angular 14/15 → 20' },
      { label: 'Architecture', value: 'Standalone & Config-Based' },
      { label: 'Adoption', value: 'Live Org Directory' },
    ],
    architecturalHighlights: [
      'Actively utilized across the organization to manage centralized employee profiles, departmental hierarchies, and staff directory records.',
      'Modernized core framework from Angular 14/15 to Angular 20, completely eliminating legacy NgModule declarations in favor of modern standalone components.',
      'Adopted a config-based architecture using ApplicationConfig and functional providers (provideRouter, provideHttpClient) to streamline bootstrapping and dependency injection.',
      'Restructured routing architecture with route-level lazy loading, modular standalone route configurations, and functional route guards for instant view transitions.',
      'Engineered responsive UI components for organizational directory trees, employee profiles, and staff data tables with real-time search and multi-parameter filtering.',
      'Integrated RESTful backend endpoints with typed service models, centralized HTTP error handling, and robust form validation for employee profile management.',
    ],
    techStack: [
      'Angular 20',
      'TypeScript',
      'Standalone Components',
      'Config-Based Routing',
      'RxJS',
      'Reactive Forms',
      'REST APIs',
      'Bootstrap',
      'SCSS',
    ],
    keyWins: [
      'Seamlessly upgraded live organization platform from Angular 14/15 to Angular 20 with zero downtime for active internal employee workflows.',
      'Eliminated NgModule boilerplate across all feature modules, establishing a lean, maintainable, config-based standalone architecture.',
      'Accelerated view transitions and reduced initial bundle footprints through route-level code splitting and lazy-loaded standalone routes.',
      'Standardized employee directory search, profile viewing, and reporting line lookups across all internal departments.',
    ],
    featured: true,
  },
  {
    id: 'invoice-management',
    title: 'Enterprise Invoice & Billing Suite',
    clientOrContext: 'Guava Trees Softech Internal & Client Suite',
    role: 'Frontend Developer',
    period: '2023 – 2024',
    category: 'angular',
    projectScope: 'live',
    image: 'images/project-invoice-suite.jpg',
    badge: 'Popular',
    summary:
      'Engineered an end-to-end invoice generation, tracking, and export module featuring dynamic form validation, status tracking, and high-fidelity PDF/Excel export capabilities.',
    metrics: [
      { label: 'Export Formats', value: 'PDF & Excel' },
      { label: 'Validation', value: 'Dynamic Multi-tier' },
    ],
    architecturalHighlights: [
      'Engineered dynamic form models with complex multi-field calculations for taxes, discounts, and itemized billing lines.',
      'Integrated client-side PDF document rendering and Excel data serialization with custom branding templates.',
      'Built responsive data tables with advanced multi-column filtering, sorting, and inline editing using PrimeNG.',
    ],
    techStack: ['Angular', 'PrimeNG', 'PrimeFlex', 'TypeScript', 'Reactive Forms', 'Excel/PDF Export'],
    keyWins: [
      'Streamlined billing cycles and reduced client invoice generation time by 60%.',
      'Provided export fidelity across various device resolutions and print layouts.',
    ],
    featured: false,
  },
  {
    id: 'backline-hr',
    title: 'BACKLINE — HR & Attendance Platform',
    clientOrContext: 'Enterprise Internal Platform',
    role: 'Frontend Developer',
    period: '2022 – 2023',
    category: 'angular',
    projectScope: 'live',
    image: 'images/project-4.svg',
    badge: 'Popular',
    summary:
      'Developed modular Angular components for leave management, attendance tracking, and employee performance workflows for 150+ active enterprise staff members.',
    metrics: [
      { label: 'Active Users', value: '150+' },
      { label: 'Modules', value: 'Attendance, Leaves & KPIs' },
    ],
    architecturalHighlights: [
      'Built modular, lazy-loaded feature components for attendance logs, shift rosters, and annual leave quota tracking.',
      'Executed progressive Angular framework upgrades ensuring adherence to newer TypeScript versions and performance standards.',
      'Integrated real-time employee attendance clocking with geolocation validation rules.',
    ],
    techStack: ['Angular', 'TypeScript', 'SCSS', 'REST APIs', 'PrimeNG'],
    keyWins: [
      'Supported 150+ internal employees with zero downtime during Angular version upgrades.',
      'Simplified leave request approvals for departmental managers.',
    ],
    featured: false,
  },
  {
    id: 'mern-ecommerce',
    title: 'MERN Fullstack E-Commerce Platform',
    clientOrContext: 'Open Source (Fullstack MERN)',
    role: 'Fullstack Developer',
    period: '2024',
    category: 'fullstack',
    projectScope: 'personal',
    image: 'images/project-fullstack.svg',
    badge: 'MERN Stack',
    githubUrl: 'https://github.com/hhajare7/MERN-E-Commerce-',
    summary:
      'Engineered a fullstack MERN e-commerce application with React, Node.js, Express, and MongoDB, featuring dynamic product catalogs, Redux cart management, and secure JWT authentication.',
    metrics: [
      { label: 'Architecture', value: 'MERN Stack' },
      { label: 'Database', value: 'MongoDB NoSQL' },
      { label: 'State Store', value: 'Redux Toolkit' },
    ],
    architecturalHighlights: [
      'Built RESTful API backend using Node.js and Express with MongoDB schemas for products, users, and orders.',
      'Implemented centralized client state management using Redux Toolkit for cart operations and user session persistence.',
      'Engineered responsive, mobile-first product catalogs with category filtering, search, and dynamic pricing calculations.',
      'Configured JWT authentication with protected routes for user profiles and order checkout workflows.',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'JWT Auth', 'REST APIs', 'Tailwind CSS'],
    keyWins: [
      'Demonstrated fullstack MERN capabilities from database schema design to responsive UI reactivity.',
      'Implemented seamless state synchronization between shopping cart, user session, and backend APIs.',
    ],
    featured: true,
  },
  {
    id: 'social-media-redux',
    title: 'Social Media Platform with Redux Toolkit',
    clientOrContext: 'Open Source (React & Redux)',
    role: 'Frontend Developer',
    period: '2024',
    category: 'react',
    projectScope: 'personal',
    image: 'images/project-react.svg',
    badge: 'Redux Toolkit',
    githubUrl: 'https://github.com/hhajare7/Social-Media-with-Redux',
    summary:
      'Built a dynamic social media application using React and Redux Toolkit, featuring interactive feed timelines, optimistic post liking/commenting, and asynchronous REST API integration.',
    metrics: [
      { label: 'Framework', value: 'React 18' },
      { label: 'State Management', value: 'Redux Toolkit' },
      { label: 'Async Flow', value: 'createAsyncThunk' },
    ],
    architecturalHighlights: [
      'Architected centralized state store using Redux Toolkit slices, handling posts, user feeds, and interaction statuses.',
      'Implemented asynchronous API fetching using createAsyncThunk with pending, fulfilled, and rejected action dispatching.',
      'Created interactive post creation, deletion, and like toggling with optimistic UI updates for snappy responsiveness.',
      'Styled clean, modern responsive card layouts using CSS modules and modern flexbox layouts.',
    ],
    techStack: ['React', 'Redux Toolkit', 'JavaScript (ES6+)', 'REST APIs', 'Async Thunk', 'CSS3 Modules'],
    keyWins: [
      'Demonstrates clean Redux slice patterns and immutable state transitions.',
      'Structured scalable folder architecture ready for enterprise extension.',
    ],
    featured: true,
  },
  {
    id: 'taskflow-tracker',
    title: 'TaskFlow — Modern Workflow & Task Tracker',
    clientOrContext: 'Open Source (Productivity Suite)',
    role: 'Frontend Engineer',
    period: '2026',
    category: 'javascript',
    projectScope: 'personal',
    image: 'images/project-2.svg',
    badge: 'Productivity',
    githubUrl: 'https://github.com/hhajare7/taskflow',
    summary:
      'Modern task management and workflow tracking platform featuring interactive stage boards, priority tagging, status filtering, and persistent browser storage.',
    metrics: [
      { label: 'UI Architecture', value: 'Modern CSS & Grid' },
      { label: 'State Sync', value: 'LocalStorage Sync' },
      { label: 'Device Support', value: '100% Responsive' },
    ],
    architecturalHighlights: [
      'Engineered Kanban-style workflow boards with dynamic task creation, status advancement, and priority tagging.',
      'Built robust client-side persistence using Web Storage APIs to synchronize state across browser sessions.',
      'Designed aesthetic, accessible user interfaces with smooth micro-animations and responsive CSS layouts.',
    ],
    techStack: ['TypeScript', 'Modern CSS', 'Responsive UI', 'DOM State', 'LocalStorage API', 'Workflow Engine'],
    keyWins: [
      'Lightweight, zero-dependency architecture ensuring instant load speeds and silky smooth interactions.',
      'Created an intuitive personal productivity dashboard for daily engineering workflows.',
    ],
    featured: false,
  },
  {
    id: 'myntra-clone',
    title: 'Myntra E-Commerce Storefront Clone',
    clientOrContext: 'Open Source (E-Commerce Web App)',
    role: 'Frontend Developer',
    period: '2024',
    category: 'javascript',
    projectScope: 'personal',
    image: 'images/project-3.svg',
    badge: 'JavaScript',
    githubUrl: 'https://github.com/hhajare7/Myntra-clone',
    summary:
      'High-fidelity fashion e-commerce storefront clone featuring dynamic multi-parameter catalog filtering, interactive shopping bag calculations, and responsive mobile-first navigation.',
    metrics: [
      { label: 'Catalog', value: 'Dynamic Multi-Filter' },
      { label: 'Bag State', value: 'Real-Time Cart Calc' },
      { label: 'Layout', value: 'Mobile-First Responsive' },
    ],
    architecturalHighlights: [
      'Built dynamic multi-criteria product filtering engine by category, brand, rating, and price point.',
      'Implemented interactive shopping bag with real-time tax, convenience fee, and discount calculations.',
      'Designed high-fidelity fashion retail interface with category mega-menus and responsive product cards.',
    ],
    techStack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'DOM Manipulation', 'Dynamic Filtering', 'Shopping Cart'],
    keyWins: [
      'Accurately replicated commercial fashion retail shopping experience and checkout workflows.',
      'Engineered modular vanilla JavaScript architecture handling complex DOM state updates.',
    ],
    featured: false,
  },
  {
    id: 'parking-studio',
    title: 'ParkingStudio — Smart Slot Reservation System',
    clientOrContext: 'Open Source (Utility Web App)',
    role: 'Frontend Developer',
    period: '2022',
    category: 'javascript',
    projectScope: 'personal',
    image: 'images/project-6.svg',
    badge: 'JavaScript',
    githubUrl: 'https://github.com/hhajare7/parkingstudio',
    summary:
      'Interactive parking slot allocation and reservation platform featuring a visual floor grid visualizer, automated duration calculations, and booking status management.',
    metrics: [
      { label: 'Floor Grid', value: 'Interactive Slot Matrix' },
      { label: 'Calculation', value: 'Real-Time Rate Engine' },
      { label: 'Design', value: 'Responsive Layout' },
    ],
    architecturalHighlights: [
      'Engineered visual slot matrix grid showing real-time occupancy status (available, reserved, occupied).',
      'Built parking duration and fee computation engine with instant receipt generation.',
      'Implemented vehicle registration form with input validation and slot allocation rules.',
    ],
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'Interactive Grid', 'DOM State', 'Booking Engine'],
    keyWins: [
      'Clean visual interface simplifying complex parking slot allocation.',
      'Robust state tracking ensuring no double-booking of parking slots.',
    ],
    featured: false,
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: 'Guava Trees Softech Pvt. Ltd.',
    location: 'Bhopal, India',
    role: 'Software Developer – Frontend',
    period: 'July 2022 – May 2026',
    summary:
      'Frontend Engineer with nearly 4 years of experience leading Angular enterprise architecture, multi-tenant SaaS platforms, and internal web systems—including core delivery on MADINA APPS (20+ client tenants) and a client deputation to Pradhi AI for voice analytics dashboards.',
    highlights: [
      'Modernized Version 2.0 across 20+ active tenants for MADINA APPS (Payments & Member Portals) with tenant-specific state isolation, dynamic theming, and multi-gateway payment integrations.',
      'Built a reusable UI component library of 20+ components using PrimeNG and PrimeFlex to standardize frontend development across enterprise products.',
      'Optimized frontend rendering via route-level lazy loading, NgRx entity caching, and reactive change strategies, eliminating redundant component re-renders.',
      'Delivered client-side architecture for an enterprise multi-tenant AI voice analytics platform during a client deputation to Pradhi AI.',
      'Engineered chunk-based real-time audio recording & multi-format audio upload features for low-latency voice ingestion.',
      'Constructed dynamic Reactive Forms with custom validators and FormArray controls for configurable tenant workflows and prompt templating.',
      'Designed interactive conversational analytics dashboards using D3.js call-metric heatmaps, bar graphs, and pie charts.',
      'Integrated Keycloak authentication with automated session token refresh, tenant-aware route guards, and centralized global exception handling.',
    ],
    techUsed: [
      'Angular (v14–v21)',
      'TypeScript',
      'RxJS',
      'NgRx',
      'Angular Signals',
      'D3.js',
      'PrimeNG',
      'PrimeFlex',
      'Tailwind CSS',
      'REST APIs',
      'Keycloak (RBAC)',
    ],
  },
];

export const EDUCATION_DATA = {
  degree: 'Bachelor of Technology (B.Tech)',
  institution: 'Oriental College of Technology',
  location: 'Bhopal, India',
  aggregate: '71.4%',
  highlights: 'Graduated with strong technical fundamentals in software engineering and algorithms.',
};

export interface EngagementModel {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  icon: string;
  description: string;
  offerings: string[];
  timeline: string;
  defaultRoleValue: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'fulltime',
    title: 'Full-Time Senior Roles',
    subtitle: 'Senior Frontend Engineer • Angular Specialist',
    badge: 'Full-Time',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    icon: 'briefcase',
    description:
      'Dedicated core team engineer architecting high-scale enterprise SaaS platforms, multi-tenant systems, and stateful analytics dashboards.',
    offerings: [
      'Frontend Architecture & Angular Modernization (v14–v21)',
      'Multi-tenant state isolation & high-speed rendering performance',
      'Standardized PrimeNG / Tailwind component library systems',
      'Cross-functional team velocity & mentoring frontend engineers',
    ],
    timeline: 'Standard / Immediate Notice',
    defaultRoleValue: 'Senior Frontend Engineer (Full-Time)',
  },
  {
    id: 'contract',
    title: 'Contract & Contract-to-Hire',
    subtitle: 'Dedicated Sprint & Velocity Partner',
    badge: 'Contract / C2H',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
    icon: 'layers',
    description:
      'Technical firepower for funded startups and enterprises needing an experienced specialist to hit critical product milestones without permanent hiring delays.',
    offerings: [
      'Embedded team member in daily standups & sprint reviews',
      'Complex reactive form engines with dynamic tenant rules',
      'Zero-downtime refactors & state management overhaul',
      'Direct path to full-time conversion if mutually aligned',
    ],
    timeline: '3 to 12 Month Sprints',
    defaultRoleValue: 'Senior Frontend Specialist (Contract / C2H)',
  },
  {
    id: 'project',
    title: 'Project-Based / Freelance',
    subtitle: 'Turnkey Delivery & Specialized Consulting',
    badge: 'Turnkey Project',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
    icon: 'code',
    description:
      'End-to-end frontend execution for specialized MVPs, custom data/voice analytics dashboards, and production component libraries.',
    offerings: [
      'SaaS MVP frontend build from Figma or product specs',
      'Real-time voice & call analytics visualizers (D3.js / WebAudio)',
      'Design system & reusable component library delivery',
      'Codebase health audits & Core Web Vitals optimization',
    ],
    timeline: 'Milestone Deliverables',
    defaultRoleValue: 'Frontend Project / Freelance Consulting',
  },
];

