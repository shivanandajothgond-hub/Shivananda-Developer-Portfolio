export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Web Frontend' | 'Database';
  summary: string;
  focusAreas: string[];
  appliedIn: string;
}

export interface ProjectItem {
  id: 'expense-tracker' | 'attendance-system' | 'foodhub';
  title: string;
  subtitle: string;
  category: 'Web Frontend' | 'Management Systems';
  stack: string[];
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  architectureNote: string;
}

export const PROFILE = {
  name: 'Shivananda B.',
  role: 'Fresher Software Developer',
  location: 'Bidar, Karnataka, India',
  university: 'REVA University',
  degree: 'B.Tech in Computer Science and Engineering',
  graduationYear: '2026',
  cgpa: '8.2',
  cgpaScale: '10.0',
  heroImage: '/src/assets/images/hero_workspace_scene_1796360085903.jpg',
  placeholders: {
    email: 'your.email@example.com',
    phone: '+91 XXXXX XXXXX',
    github: 'github.com/your-username',
    linkedin: 'linkedin.com/in/your-profile',
  },
} as const;

export const HERO_METRICS = [
  { label: 'Cumulative GPA', value: '8.2 / 10', detail: 'REVA University CSE' },
  { label: 'Graduation Year', value: '2026', detail: 'B.Tech Computer Science' },
  { label: 'Core Tech Stack', value: '6 Skills', detail: 'C · Python · Web · MySQL' },
  { label: 'Featured Projects', value: '3 Built', detail: 'Web & Academic Systems' },
] as const;

export const EDUCATION_RECORD = {
  institution: 'REVA University',
  degree: 'Bachelor of Technology — Computer Science and Engineering',
  graduationYear: '2026',
  cgpa: '8.2',
  location: 'Karnataka, India',
  coursework: [
    'Data Structures & Algorithms',
    'Database Management Systems (MySQL)',
    'Object-Oriented Programming',
    'Web Technologies & Frontend Design',
    'Operating Systems & Computer Networks',
    'Software Engineering Principles',
  ],
} as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    summary: 'Structured procedural programming, memory fundamentals, pointers, and algorithmic problem solving.',
    focusAreas: ['Arrays & Pointers', 'Modular Functions', 'File Handling'],
    appliedIn: 'Core CS Coursework & Algorithms',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary: 'Clean, readable application logic, scripting workflows, data structures, and backend automation.',
    focusAreas: ['OOP Design', 'Data Processing', 'Logic Automation'],
    appliedIn: 'Student Attendance Management System',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Frontend',
    summary: 'Semantic document structure, accessible landmarks, responsive forms, and clean markup hierarchy.',
    focusAreas: ['Semantic Tags', 'Form Validation', 'Accessible DOM'],
    appliedIn: 'Personal Expense Tracker & FoodHub',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Frontend',
    summary: 'Modern responsive layouts using Flexbox, CSS Grid, custom properties, and clean visual polish.',
    focusAreas: ['Flexbox & Grid', 'Responsive Breakpoints', 'UI Transitions'],
    appliedIn: 'Personal Expense Tracker & FoodHub',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Frontend',
    summary: 'Interactive DOM manipulation, state management, event-driven UI updates, and client-side persistence.',
    focusAreas: ['ES6+ Syntax', 'DOM & Events', 'LocalStorage State'],
    appliedIn: 'Personal Expense Tracker & FoodHub',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    summary: 'Relational schema design, normalized tables, joins, and structured queries for reliable record keeping.',
    focusAreas: ['Schema Design', 'CRUD Queries', 'Relational Joins'],
    appliedIn: 'Student Attendance Management System',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'expense-tracker',
    title: 'Personal Expense Tracker',
    subtitle: 'Client-side finance ledger & category breakdown utility',
    category: 'Web Frontend',
    stack: ['HTML', 'CSS', 'JavaScript'],
    year: '2025',
    image: '/src/assets/images/project_expense_tracker_1796360086192.jpg',
    imageAlt: 'Personal Expense Tracker dark slate interface showing monthly spending analytics and transaction ledger',
    summary:
      'A responsive personal budgeting web application built with HTML, CSS, and JavaScript to record daily expenses, categorize spending, and monitor monthly balances in real time.',
    highlights: [
      'Instant add, filter, and delete transactions with real-time total recalculation.',
      'Category-wise spending breakdown for Food, Travel, Utilities, and Study.',
      'Responsive single-page layout with clean form validation and LocalStorage persistence.',
    ],
    architectureNote:
      'Built without external frameworks to strengthen core DOM manipulation, state synchronization, and CSS Grid layout precision.',
  },
  {
    id: 'attendance-system',
    title: 'Student Attendance Management System',
    subtitle: 'Structured academic tracking & percentage calculation portal',
    category: 'Management Systems',
    stack: ['Python', 'MySQL', 'HTML', 'CSS'],
    year: '2025',
    image: '/src/assets/images/project_attendance_system_1796360086591.jpg',
    imageAlt: 'Student Attendance Management System portal displaying structured attendance records table',
    summary:
      'A structured management system designed to streamline daily classroom attendance logging, maintain student rosters, and compute accurate subject-wise attendance percentages.',
    highlights: [
      'Organized student roster with quick Present / Absent marking workflows.',
      'Automated attendance percentage calculation with shortage threshold awareness.',
      'Relational MySQL table design separating students, courses, and daily logs.',
    ],
    architectureNote:
      'Designed around normalized relational entities to eliminate duplicate attendance entries and support fast date-range lookups.',
  },
  {
    id: 'foodhub',
    title: 'FoodHub',
    subtitle: 'Responsive online food ordering website & cart experience',
    category: 'Web Frontend',
    stack: ['HTML', 'CSS', 'JavaScript'],
    year: '2025',
    image: '/src/assets/images/project_foodhub_web_1796360087166.jpg',
    imageAlt: 'FoodHub dark-themed food ordering website displaying curated dish cards and cart controls',
    summary:
      'A modern food ordering website featuring browsable dish categories, interactive menu cards, dynamic cart management, and a smooth responsive layout across desktop and mobile screens.',
    highlights: [
      'Category filtering across Mains, Starters, Beverages, and Desserts.',
      'Interactive cart drawer supporting quantity adjustments and live subtotal updates.',
      'Mobile-friendly navigation and clear visual hierarchy for quick meal selection.',
    ],
    architectureNote:
      'Focused on clean UI component structure, intuitive cart state updates, and responsive grid cards across viewports.',
  },
];
