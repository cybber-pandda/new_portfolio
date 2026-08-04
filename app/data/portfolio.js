// ─── Portfolio Data ───────────────────────────────────────────────────────────
// Edit this file to customize all portfolio content

export const personal = {
  name: "Jonh Daveson Dator",
  role: "Quality Assurance / Web Developer",
  tagline: "Focused on QA & Web Development",
  bio: "I test and build web applications with the help of modern AI-assisted coding tools, focused on catching bugs early and building things that actually work.",
  location: "Sampaloc, Quezon",
  email: "thejddator@gmail.com",
  phone: "09309847883",
  availableForWork: true,
  socials: {
    github: "https://github.com/cybber-pandda",
    linkedin: "https://www.linkedin.com/in/jddator",
    twitter: "",
    email: "mailto:thejddator@gmail.com",
  },
  resumeUrl: "/resume.pdf",
};

export const skills = [
  {
    category: "Quality Assurance",
    icon: "Shield",
    items: [
      "Manual Testing",
      "Black Box Testing",
      "Functional Testing",
      "Regression Testing",
      "Test Case Design & Documentation",
      "Bug Tracking & Defect Reporting",
      "TestSprite",
      "Postman (API testing basics)",
    ],
  },
  {
    category: "Web Development",
    icon: "Monitor",
    items: [
      "Laravel",
      "React",
      "Inertia.js",
      "HTML & CSS",
      "Tailwind CSS",
      "MySQL",
    ],
  },
  {
    category: "Tools, AI & Deployment",
    icon: "Wrench",
    items: [
      "Claude (implementation planning & complex backend logic)",
      "Gemini (frontend development)",
      "Figma",
      "Draw.io",
      "Google Sheets",
      "Git",
      "Hostinger (deployment)",
      "DigitalOcean (basic droplet setup)",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "TantucoCTC — Order Management System",
    description: "A Web-based Order Management and Delivery Tracking System for Tantuco Construction and Trading Corporation",
    longDescription: "Tantuco-CTC handles the complete procurement-to-delivery pipeline, including product catalogs, purchase requests, quotations, payment processing with credit terms, inventory management with batch tracking, real-time GPS delivery tracking, and detailed reporting.",
    role: "QA Tester, UI/UX Designer & Developer",
    achievements: [
      "Executed 40+ test cases and documented 50+ bugs, annotating UI defects directly on Figma mockups for developer reference.",
      "Debugged and resolved the majority of the system's core bugs to ensure a stable production release.",
      "Designed activity diagrams in Draw.io for 4 user roles, mapping system flow to reduce logic gaps during development.",
      "Created end-to-end UI design in Figma based on system requirements."
    ],
    tags: ["PHP 8", "Laravel 8", "Blade", "JavaScript", "SCSS"],
    category: "Capstone",
    image: "", // ADD YOUR SCREENSHOT PATH HERE (e.g., "/images/tantuco.png")
    liveUrl: "#",
    githubUrl: "",
    featured: true,
    gradient: "from-blue-500/20 to-cyan-600/20",
    accentColor: "#3b82f6",
    year: 2024,
    docs: [
      { label: "Bug Documentation", url: "https://drive.google.com/drive/folders/15THsK7iz2DoZslVg8yaK-jy0MrXpkcl3" },
      { label: "UI Design (Figma)", url: "https://www.figma.com/design/itnRQquTc7O04KLUt0lzWE/Backup?node-id=1-53862&t=qFs934QiWSsFU4fm-1" },
    ],
  },
  {
    id: 2,
    title: "BaleLink — Wholesale Marketplace",
    description: "An enterprise-grade B2B wholesale marketplace, inventory management, logistics, and dispatch coordination platform.",
    longDescription: "Built with Laravel 12, Inertia.js v2, and React 18. Manages KYB verification, dynamic tiered pricing, real-time messaging, rider dispatching, and ledger accounting — all from a single platform.",
    role: "Full-Stack Developer",
    achievements: [
      "Built a full-stack wholesale marketplace (Laravel, React, Inertia.js, MySQL) covering inventory management, logistics, and dispatch coordination.",
      "Designed role-based access and workflows for 7 user roles including Super Admin, Finance, Logistics, and Courier."
    ],
    tags: ["Laravel 12", "Inertia.js v2", "React 18", "MySQL"],
    category: "Client Project",
    image: "/images/balelink/01-admin-dashboard.png",
    screenshots: [
      {
        src: "/images/balelink/01-admin-dashboard.png",
        alt: "BaleLink Super Admin dashboard with platform metrics and order status charts",
        label: "Platform overview",
        description: "Administrators monitor users, approvals, inventory, revenue, and fulfillment from one dashboard.",
      },
      {
        src: "/images/balelink/02-b2b-marketplace.png",
        alt: "BaleLink B2B marketplace product catalog with filters and bale availability",
        label: "B2B marketplace",
        description: "Verified clients browse graded bale inventory with filtering, pricing, and live availability.",
      },
      {
        src: "/images/balelink/03-purchase-request.png",
        alt: "BaleLink purchase request page with selected products and order summary",
        label: "Purchase request",
        description: "Selected bales become a structured request that is routed to Finance for approval.",
      },
      {
        src: "/images/balelink/04-quotation-review.png",
        alt: "BaleLink quotation review with payment terms and financial summary",
        label: "Quotation review",
        description: "Clients review itemized pricing, VAT, payment options, delivery estimates, and quotation terms.",
      },
      {
        src: "/images/balelink/05-paymongo-qrph.png",
        alt: "PayMongo sandbox checkout for a BaleLink order using QR Ph",
        label: "QR Ph payment",
        description: "The checkout supports sandbox-tested PayMongo QR Ph payments alongside flexible order terms.",
      },
      {
        src: "/images/balelink/06-courier-assignment.png",
        alt: "BaleLink dispatcher screen for assigning a courier and delivery schedule",
        label: "Courier assignment",
        description: "Dispatchers verify fulfillment documents, schedule delivery, and assign an available courier.",
      },
      {
        src: "/images/balelink/07-proof-of-delivery.png",
        alt: "BaleLink courier delivery screen with COD and proof of delivery uploads",
        label: "Proof of delivery",
        description: "Couriers see collection instructions and submit signed documents and delivery evidence.",
      },
      {
        src: "/images/balelink/08-order-tracking.png",
        alt: "BaleLink delivered sales order with a complete tracking timeline",
        label: "Order tracking",
        description: "Clients follow each fulfillment milestone, confirm receipt, and access after-sales actions.",
      },
      {
        src: "/images/balelink/09-return-request.png",
        alt: "BaleLink refund and replacement request with evidence and return summary",
        label: "Returns and refunds",
        description: "A guided RMA workflow captures evidence, return method, affected items, and claim value.",
      },
    ],
    liveUrl: "https://bale-link.nathaliag-cstc.com",
    githubUrl: "",
    featured: true,
    gradient: "from-emerald-500/20 to-teal-600/20",
    accentColor: "#10b981",
    year: 2025,
  },
  {
    id: 3,
    title: "InternTrack — Internship Manager",
    description: "A full-featured internship management system for interns, supervisors, and departments.",
    longDescription: "Built with Laravel 12, Inertia.js v2, and React 18. Manages interns, supervisors, departments, tasks, evaluations, attendance, and more — all from a single platform.",
    role: "Full-Stack Developer",
    achievements: [
      "Independently built a full-featured internship management prototype (Laravel, React, Inertia.js, Tailwind CSS, MySQL) with attendance tracking, task management, and period evaluations.",
      "Extended the original system scope with time-tracking, intern grading, and project assignment across 3 user roles."
    ],
    tags: ["Laravel 12", "Inertia.js v2", "React 18"],
    category: "Prototype",
    image: "/images/interntrack/01-admin-dashboard.png",
    screenshots: [
      {
        src: "/images/interntrack/01-admin-dashboard.png",
        alt: "InternTrack administrator dashboard with attendance, task, evaluation, and OJT metrics",
        label: "Admin overview",
        description: "Administrators monitor interns, teams, attendance, task completion, evaluations, grades, and credited hours from one dashboard.",
      },
      {
        src: "/images/interntrack/02-admin-reports.png",
        alt: "InternTrack detailed intern report with task ratings and published period evaluation",
        label: "Intern reporting",
        description: "Detailed reports combine task performance, criteria scores, and published period evaluations for each intern.",
      },
      {
        src: "/images/interntrack/03-supervisor-dashboard.png",
        alt: "InternTrack supervisor dashboard showing team attendance, tasks, ratings, and intern progress",
        label: "Supervisor overview",
        description: "Supervisors get a team-scoped view of attendance, workloads, performance, feedback, and OJT progress.",
      },
      {
        src: "/images/interntrack/04-supervisor-task-review.png",
        alt: "InternTrack supervisor task review board with task states and management actions",
        label: "Task review workflow",
        description: "A structured review board lets supervisors assign work, evaluate completed tasks, and request revisions.",
      },
      {
        src: "/images/interntrack/05-supervisor-evaluations.png",
        alt: "InternTrack supervisor evaluations page with five performance criteria and average ratings",
        label: "Performance evaluations",
        description: "Supervisors score completed work across quality, timeliness, communication, initiative, and teamwork.",
      },
      {
        src: "/images/interntrack/06-supervisor-intern-performance.png",
        alt: "InternTrack intern performance page with task scores and period grades",
        label: "Intern performance",
        description: "Team performance summaries surface task averages, published grades, and individual evaluation details.",
      },
      {
        src: "/images/interntrack/07-intern-dashboard.png",
        alt: "InternTrack intern dashboard with OJT progress, attendance, tasks, and announcements",
        label: "Intern portal",
        description: "Interns can track required hours, recent attendance, active tasks, performance, grades, and announcements.",
      },
      {
        src: "/images/interntrack/08-intern-time-log.png",
        alt: "InternTrack time log page with clock controls, daily sessions, and attendance history",
        label: "Attendance and time logs",
        description: "Flexible clock controls support daily sessions while preserving a clear history of rendered and credited hours.",
      },
      {
        src: "/images/interntrack/09-intern-tasks.png",
        alt: "InternTrack intern task list with priorities, statuses, deadlines, and technology tags",
        label: "Intern task workspace",
        description: "Interns manage assigned work through status filters, priority indicators, deadlines, revision states, and stack tags.",
      },
      {
        src: "/images/interntrack/10-certificate-verification.png",
        alt: "Public InternTrack certificate verification page showing verified intern credentials",
        label: "Certificate verification",
        description: "A public verification portal confirms certificate authenticity, completed hours, grade, supervisor, and technologies used.",
      },
    ],
    liveUrl: "https://creativeportfolio.tech",
    githubUrl: "https://github.com/cybber-pandda/dynamic_interntracking",
    featured: false,
    gradient: "from-purple-500/20 to-violet-600/20",
    accentColor: "#8b5cf6",
    year: 2025,
    docs: [
      { label: "Test & Bug Documentation", url: "https://docs.google.com/spreadsheets/d/10ov94A4gimR29zI_kjaCvg65LQXHlFMCUqa-kWnX6lY/edit?gid=1002507232#gid=1002507232" },
    ],
  },
  {
    id: 4,
    title: "StockSavor — Restaurant Operations",
    description: "A modern, role-based inventory management system built for restaurant operations.",
    longDescription: "StockSavor streamlines ingredient tracking, stock-in/stock-out workflows, batch management with FIFO (First In, First Out), and expired ingredient handling — all through an intuitive, mobile-friendly interface.",
    role: "Full-Stack Developer",
    tags: ["Laravel", "React", "Inertia.js", "MySQL"],
    category: "Personal",
    image: "", // ADD YOUR SCREENSHOT PATH HERE
    liveUrl: "",
    githubUrl: "https://github.com/cybber-pandda/StockSavor",
    featured: false,
    gradient: "from-amber-500/20 to-orange-600/20",
    accentColor: "#f59e0b",
    year: 2025,
  },
  {
    id: 5,
    title: "Artisora — Web Application",
    description: "A modern full-stack web application combining a robust PHP backend with a dynamic React frontend.",
    longDescription: "Built with Laravel 12, React 18, and Tailwind CSS, enhanced with real-time capabilities through Pusher and Inertia.js integration.",
    role: "Full-Stack Developer",
    tags: ["Laravel 12", "React 18", "Tailwind CSS", "Pusher", "Inertia.js"],
    category: "Personal",
    image: "", // ADD YOUR SCREENSHOT PATH HERE
    liveUrl: "",
    githubUrl: "https://github.com/cybber-pandda/artisora",
    featured: false,
    gradient: "from-pink-500/20 to-rose-600/20",
    accentColor: "#ec4899",
    year: 2025,
  },
];

export const blogPosts = [
  {
    title: "The Architecture of Great Developer Tools",
    excerpt:
      "What separates tools that developers love from tools they merely tolerate? A deep dive into CLI ergonomics, progressive disclosure, and the 'pit of success' philosophy.",
    date: "Jan 12, 2025",
    readTime: "8 min read",
    tags: ["DX", "Architecture"],
    url: "https://blog.dev",
  },
  {
    title: "Building Real-Time Features That Actually Scale",
    excerpt:
      "WebSockets, SSE, long-polling, or Kafka? A pragmatic comparison of real-time architectures with concrete examples from production systems.",
    date: "Dec 3, 2024",
    readTime: "11 min read",
    tags: ["Backend", "WebSockets"],
    url: "https://blog.dev",
  },
  {
    title: "Framer Motion Deep Dive: Layout Animations",
    excerpt:
      "Layout animations are Framer Motion's most powerful — and misunderstood — feature. This guide covers shared layout, FLIP technique internals, and gotchas.",
    date: "Nov 18, 2024",
    readTime: "6 min read",
    tags: ["React", "Animation"],
    url: "https://blog.dev",
  },
];
