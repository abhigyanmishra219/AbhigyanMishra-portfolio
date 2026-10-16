export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  url?: string;
  tags: string[];
  isProduction: boolean;
  highlightBadge: string;
  clientType?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  badge?: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: string }[];
}

export const personalInfo = {
  name: "Abhigyan Mishra",
  role: "Software Engineer",
  subRole: "Full-Stack Developer",
  status: "Available for Software Engineering Roles",
  location: "India",
  email: "abhigyanmishra026@gmail.com",
  phone: "+91 9555536312",
  phoneDisplay: "+91 95555 36312",
  github: "https://github.com/abhigyanmishra219",
  linkedin: "https://linkedin.com/in/abhigyanmishra06",
  resumePath: "/resume/resume.pdf",
  bio: "Software engineer experienced in building and deploying production web applications, scalable business platforms, and responsive user interfaces. Skilled in Next.js, React, TypeScript, backend development, database design, API integrations, authentication, and deployment. Focused on building reliable, secure, and user-friendly software solutions.",
  about: "Software engineer with proven experience in building and shipping production web applications. Having worked as a sole engineer delivering client systems, I take ownership of the full development lifecycle—from responsive UI architecture and component modularity to backend APIs, database design, and production deployment.",
};

export const projects: Project[] = [
  {
    id: "lead2ledger",
    title: "Lead2Ledger CRM",
    category: "Client / Production Application",
    description:
      "Enterprise lead-to-client pipeline and financial tracking platform built for high-throughput sales management, customer lifecycle tracking, and real-time ledger accounting.",
    url: "https://lead2leadure.in",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    isProduction: true,
    highlightBadge: "Production Client App",
    clientType: "Commercial Enterprise",
  },
  {
    id: "dhurava-erp",
    title: "Dhurava ERP",
    category: "Client / Production Enterprise Suite",
    description:
      "Cloud-based enterprise resource planning platform centralizing inventory management, cross-department workflow coordination, and business operations for modern organizations.",
    url: "https://erp.dhurava.com",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    isProduction: true,
    highlightBadge: "Production Client App",
    clientType: "Enterprise Platform",
  },
  {
    id: "uttarakhand-rugby",
    title: "Uttarakhand Rugby Association",
    category: "Client / Official Federation Website",
    description:
      "Official digital hub for the state sports governing body, featuring state tournament schedules, athlete profiles, news announcements, and federation initiatives with high accessibility.",
    url: "https://www.uttarakhandrugbyassociation.in/",
    tags: ["React", "Next.js", "Tailwind CSS", "Responsive Design"],
    isProduction: true,
    highlightBadge: "State Federation Site",
    clientType: "Official Sports Federation",
  },
  {
    id: "hotel-management",
    title: "Hotel Management System",
    category: "Full-Stack Application",
    description:
      "End-to-end hospitality operations system featuring real-time room reservations, billing modules, dynamic inventory states, and guest management workflows.",
    tags: ["Next.js", "shadcn/ui", "Prisma", "MongoDB"],
    isProduction: false,
    highlightBadge: "Full-Stack Application",
    clientType: "Hospitality Management System",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "digifootprints",
    role: "Full-Stack Developer",
    company: "Digifootprints",
    period: "May 2026 – September 2026",
    badge: "Sole Engineer",
    points: [
      "Independently spearheaded the end-to-end development and production delivery of client web solutions as the sole engineer.",
      "Engineered performant, responsive frontend interfaces using Next.js, TypeScript, and utility-first styling with strict cross-browser compatibility.",
      "Architected clean RESTful API integrations and database schemas, ensuring fast data synchronization and high availability.",
      "Standardized UI component libraries, accessibility compliance, and code maintainability across client deliverables.",
    ],
  },
  {
    id: "explorin",
    role: "Software Development Trainee",
    company: "Explorin",
    period: "July 2025 – August 2025",
    badge: "Engineering Trainee",
    points: [
      "Underwent intensive training in modern frontend paradigms, data structures, and modular software architecture.",
      "Engineered reusable React components adhering to clean code guidelines and responsive design patterns.",
      "Collaborated on version control workflows, automated linting, code reviews, and structured problem-solving.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Roorkee Institute of Technology",
    period: "2023 – 2027",
    description:
      "Rigorous coursework covering Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, and Software Engineering methodologies.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Core",
    skills: [
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Java" },
      { name: "C++" },
    ],
  },
  {
    title: "Frontend & UI Systems",
    skills: [
      { name: "React" },
      { name: "Next.js (App Router)" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui" },
      { name: "Radix UI" },
      { name: "Responsive Layouts" },
    ],
  },
  {
    title: "Backend & Persistence",
    skills: [
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "MongoDB" },
      { name: "Prisma ORM" },
      { name: "JWT Authentication" },
    ],
  },
  {
    title: "Developer Tools & Workflow",
    skills: [
      { name: "Git & GitHub" },
      { name: "Turbopack / Webpack" },
      { name: "Postman" },
      { name: "Web Accessibility (a11y)" },
      { name: "Performance Optimization" },
    ],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
