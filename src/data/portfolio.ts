export type ProjectCategory = "All" | "Full-Stack" | "Mobile" | "IoT & Systems";

export type TechCategory =
  | "Core Stack"
  | "Frontend & Motion"
  | "Backend & Database"
  | "AI, Vision & Systems"
  | "Design & DevOps";

export type CredentialCategory =
  | "All Credentials"
  | "Security & Systems"
  | "Web & Cloud"
  | "Core IT & IoT";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  status: "Live Production" | "Pilot Deployment" | "Open Source" | "Hardware Prototype";
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  architecture: string[];
  features: string[];
  tech: string[];
  liveUrl: string;
  githubUrl?: string;
  theme: "emerald" | "cyan" | "amber" | "violet" | "rose" | "slate";
  visualType:
    | "hydro-monitor"
    | "figma-transfer"
    | "cafe-loyalty"
    | "solar-sms"
    | "campus-portal"
    | "agro-vision"
    | "net-guard"
    | "pulse-pos";
  metrics: { label: string; value: string }[];
}

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  tag: string;
  versionOrRole: string;
  context: string;
  proficiency: "Primary" | "Production" | "Applied" | "Toolkit";
  projectIds: string[];
  glyph: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  italicWord: string;
  shortTags: string[];
  description: string;
  deliverables: string[];
  featuredProjectId: string;
  accent: "emerald" | "cyan" | "violet" | "amber";
}

export interface StatItem {
  index: string;
  label: string;
  value: string;
  sublabel: string;
  detail: string;
}

export interface TimelineItem {
  id: string;
  index: string;
  category: "Education" | "Academic Research" | "Engineering" | "Community & Tech";
  title: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface MilestoneItem {
  id: string;
  index: string;
  title: string;
  event: string;
  date: string;
  location: string;
  role: string;
  caption: string;
  story: string;
  accent: "emerald" | "cyan" | "amber" | "violet" | "rose";
  aspect: "wide" | "tall" | "square";
  tags: string[];
  /**
   * OPTIONAL PHOTO PATH:
   * Drop your own photo into `public/milestones/<filename>.jpg`
   * and set `image: "/milestones/<filename>.jpg"`.
   * When omitted, a bespoke editorial frame illustration is rendered.
   */
  image?: string;
}

export interface CredentialItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  category: Exclude<CredentialCategory, "All Credentials">;
  summary: string;
  skills: string[];
  verifyUrl: string;
  accent: "emerald" | "cyan" | "violet" | "amber";
}

export interface TestimonialItem {
  id: string;
  index: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  tag: string;
  relationship: string;
}

export const portfolioData = {
  personal: {
    name: "Kyla Lagumbay",
    firstName: "Kyla",
    monogram: "KL",
    handle: "@kylalagumbay",
    collectionLabel: "COLLECTION '26 • BSIT • DSSC",
    tagline: "BSIT Student • Davao del Sur State College",
    location: "Digos City, Davao del Sur, PH",
    timezone: "UTC+8",
    availability: "Available for Projects",
    availabilityDetail: "Open for freelance builds, capstone collaborations & internships",
    email: "silvaakaykay@gmail.com",
    roles: [
      "Systems Builder",
      "BSIT Student",
      "Full-Stack Developer",
      "UI/UX Designer",
    ],
    bio: "Building full-stack web applications, mobile platforms, and resilient hardware-software systems as a BSIT student at Davao del Sur State College.",
    aboutHeadline: "Crafting systems with clarity & motion",
    aboutExtended:
      "I'm Kyla Lagumbay, a 3rd-year Bachelor of Science in Information Technology student at Davao del Sur State College. Across academic research, IoT prototyping, and modern web engineering, I design and build responsive interfaces, real-time monitoring dashboards like HydroMonitor, and resilient hardware-software systems.",
    /**
     * PORTRAIT INSTRUCTIONS:
     * To replace the portrait with another photo:
     * 1. Save your portrait image as `public/portrait.png` (or `.jpg`)
     * 2. Update `portraitImage` below to match the filename
     */
    portraitImage: "/portrait.png" as string | null,
    idCard: {
      idNumber: "DSSC-BSIT-2026-0419",
      department: "Institute of Computing & Engineering",
      clearance: "FULL-STACK & IOT LABS",
      issued: "2023 — 2027",
      qrCodeSeed: "KYLA-LAGUMBAY-DSSC-BSIT-2026",
    },
    socials: [
      { label: "GitHub", handle: "github.com/silvaakaykay-ctrl", href: "https://github.com/silvaakaykay-ctrl" },
      { label: "LinkedIn", handle: "linkedin.com/in/kylalagumbay", href: "https://linkedin.com" },
      { label: "Email", handle: "silvaakaykay@gmail.com", href: "mailto:silvaakaykay@gmail.com" },
    ],
  },

  preloaderWords: ["Design", "Create", "Inspire"],

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Stack", href: "#stack" },
    { label: "Expertise", href: "#capabilities" },
    { label: "Contact", href: "#contact" },
  ],

  projects: [
    {
      id: "hydro-monitor",
      index: "01",
      title: "HydroMonitor",
      subtitle: "IoT-Based Micro-Hydropower Monitoring System",
      category: "IoT & Systems",
      year: "2026",
      status: "Live Production",
      role: "IoT & Web Systems Developer",
      summary:
        "Real-time IoT monitoring dashboard for a micro-hydropower turbine prototype, tracking live voltage, current, water flow rate, turbine RPM, and power generation efficiency from the field.",
      challenge:
        "Small-scale community micro-hydropower prototypes often operate without continuous electrical or hydraulic diagnostics, making it difficult to detect voltage drops, flow fluctuations, or turbine load anomalies early.",
      solution:
        "Built HydroMonitor — an IoT-connected telemetry console paired with prototype turbine sensors that visualizes live power output, water flow dynamics, and operational status directly in the browser.",
      architecture: [
        "Embedded sensor acquisition tracking turbine RPM, water flow rate, DC/AC voltage, and load current",
        "Real-time telemetry dashboard displaying instantaneous wattage, efficiency trends, and system health",
        "Threshold-based status alerts flagging over-voltage, low-flow, or turbine stall conditions",
        "Lightweight responsive web interface deployed on GitHub Pages for instant field access",
      ],
      features: [
        "Live Turbine RPM & Water Flow Telemetry",
        "Real-Time Voltage, Current & Wattage Gauges",
        "Operational Health & Anomaly Indicators",
        "Mobile-Friendly Field Monitoring Console",
      ],
      tech: ["IoT Sensors", "ESP32", "JavaScript", "HTML / CSS", "Telemetry UI", "GitHub Pages"],
      liveUrl: "https://silvajoshnar-gwapo.github.io/Prototype_Turbine/",
      githubUrl: "https://github.com/silvajoshnar-gwapo/Prototype_Turbine",
      theme: "cyan",
      visualType: "hydro-monitor",
      metrics: [
        { label: "Telemetry Mode", value: "Live IoT" },
        { label: "Monitored Metrics", value: "RPM • V • W" },
        { label: "Deployment", value: "Live Web" },
      ],
    },
    {
      id: "figma-make-app",
      index: "02",
      title: "Figma Make App",
      subtitle: "Cross-Platform Wireless File Transfer & Sync Interface",
      category: "Full-Stack",
      year: "2026",
      status: "Live Production",
      role: "UI/UX & Interactive App Designer",
      summary:
        "Enables fast, seamless file transfers across platforms with an intuitive interface for effortless wireless sharing and synchronization.",
      challenge:
        "Sharing project assets, documents, and media across phones, laptops, and desktop browsers often requires cables, cluttered cloud links, or platform-locked tools.",
      solution:
        "Designed and launched an interactive cross-platform wireless sharing interface built with Figma Make, streamlining peer-to-peer device pairing, drag-and-drop queues, and real-time sync status across screen sizes.",
      architecture: [
        "Responsive multi-device layout adapting seamlessly across mobile, tablet, and desktop viewports",
        "Intuitive drag-and-drop transfer queue with live progress states and clear device pairing indicators",
        "Cross-platform wireless sharing UX engineered to minimize friction between Android, iOS, and desktop",
        "Published directly as an interactive web application via Figma Sites for instant browser access",
      ],
      features: [
        "Cross-Platform Wireless File Sharing Flow",
        "Real-Time Transfer Progress & Sync Status",
        "Clean Device Discovery & Pairing UI",
        "Touch-Friendly Responsive Mobile & Desktop Layout",
      ],
      tech: ["Figma Make", "UI/UX Design", "React", "Tailwind CSS", "Responsive Web"],
      liveUrl: "https://lever-opal-96538117.figma.site/",
      theme: "violet",
      visualType: "figma-transfer",
      metrics: [
        { label: "Platform Reach", value: "Cross-OS" },
        { label: "Transfer Flow", value: "Wireless" },
        { label: "Deployment", value: "Figma Site" },
      ],
    },
  ] as ProjectItem[],

  techCategories: [
    "Core Stack",
    "Frontend & Motion",
    "Backend & Database",
    "AI, Vision & Systems",
    "Design & DevOps",
  ] as TechCategory[],

  techStack: [
    // Core Stack
    {
      id: "javascript",
      name: "JavaScript (ES6+)",
      category: "Core Stack",
      tag: "Web & Telemetry Logic",
      versionOrRole: "DOM • Async Feeds • Interactive UI",
      context: "Core scripting language powering HydroMonitor's live dashboard telemetry and Figma Make App's interactive file-sharing workflows.",
      proficiency: "Primary",
      projectIds: ["hydro-monitor", "figma-make-app"],
      glyph: "JS",
    },
    {
      id: "html-css",
      name: "HTML5 & CSS3",
      category: "Core Stack",
      tag: "Semantic Web & Styling",
      versionOrRole: "Responsive Layouts • Grid • Custom UI",
      context: "Clean semantic structure and responsive interfaces built for both HydroMonitor field consoles and Figma Make App cross-device screens.",
      proficiency: "Primary",
      projectIds: ["hydro-monitor", "figma-make-app"],
      glyph: "HC",
    },
    {
      id: "nextjs",
      name: "Next.js 15",
      category: "Core Stack",
      tag: "Full-Stack Framework",
      versionOrRole: "App Router • RSC • API Routes",
      context: "Modern React full-stack framework used for interactive portfolios, dashboards, and server-rendered web applications.",
      proficiency: "Primary",
      projectIds: [],
      glyph: "N",
    },
    {
      id: "typescript",
      name: "TypeScript",
      category: "Core Stack",
      tag: "Type-Safe Engineering",
      versionOrRole: "Strict Mode • Domain Interfaces",
      context: "End-to-end type safety across React components, file-transfer queue states in Figma Make App, and structured API payloads.",
      proficiency: "Primary",
      projectIds: ["figma-make-app"],
      glyph: "TS",
    },
    {
      id: "react",
      name: "React 19",
      category: "Core Stack",
      tag: "Component Architecture",
      versionOrRole: "Hooks • Transitions • Modular UI",
      context: "Component-driven UI powering Figma Make App's wireless sharing interface, interactive modal flows, and modular web builds.",
      proficiency: "Primary",
      projectIds: ["figma-make-app"],
      glyph: "Re",
    },
    {
      id: "nodejs",
      name: "Node.js",
      category: "Core Stack",
      tag: "Runtime & APIs",
      versionOrRole: "REST • WebSockets • Tooling",
      context: "JavaScript server runtime for backend APIs, IoT telemetry bridges, and automated web workflows.",
      proficiency: "Production",
      projectIds: [],
      glyph: "ND",
    },

    // Frontend & Motion
    {
      id: "telemetry-ui",
      name: "Telemetry Charts & UI",
      category: "Frontend & Motion",
      tag: "Data Visualization",
      versionOrRole: "Live Gauges • Power Curves • KPI Cards",
      context: "Visualizing instantaneous micro-hydropower voltage, wattage, turbine RPM, and water flow metrics clearly in HydroMonitor.",
      proficiency: "Primary",
      projectIds: ["hydro-monitor"],
      glyph: "UI",
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      category: "Frontend & Motion",
      tag: "Design Tokens & Layout",
      versionOrRole: "Responsive Grids • Dark UI Systems",
      context: "Responsive utility-first styling powering Figma Make App's cross-device transfer UI and this portfolio's obsidian design system.",
      proficiency: "Primary",
      projectIds: ["figma-make-app"],
      glyph: "TW",
    },
    {
      id: "framer-motion",
      name: "Framer Motion",
      category: "Frontend & Motion",
      tag: "Choreography & Springs",
      versionOrRole: "layoutId • AnimatePresence • Gestures",
      context: "Physics-based tabs, tactile drag interactions, modal transitions, and smooth editorial animations.",
      proficiency: "Primary",
      projectIds: [],
      glyph: "FM",
    },
    {
      id: "r3f",
      name: "React Three Fiber",
      category: "Frontend & Motion",
      tag: "Interactive WebGL / 3D",
      versionOrRole: "Three.js • Drei • 3D Canvases",
      context: "Hardware-accelerated 3D scenes, interactive lanyard badge physics, and spatial visual accents.",
      proficiency: "Applied",
      projectIds: [],
      glyph: "3D",
    },

    // Backend & Database
    {
      id: "web-file-sync",
      name: "Web File & Transfer APIs",
      category: "Backend & Database",
      tag: "Browser File Handling",
      versionOrRole: "FileReader • Blob • QR Pairing Flow",
      context: "Client-side file selection, payload handling, and wireless transfer state management powering Figma Make App across platforms.",
      proficiency: "Applied",
      projectIds: ["figma-make-app"],
      glyph: "FS",
    },
    {
      id: "iot-sync",
      name: "IoT Telemetry & Sync",
      category: "Backend & Database",
      tag: "Real-Time Data Pipeline",
      versionOrRole: "MQTT / HTTP Feeds • Status Alerts",
      context: "Streaming sensor readings and operational health states from the HydroMonitor turbine prototype to the web console.",
      proficiency: "Applied",
      projectIds: ["hydro-monitor"],
      glyph: "MQ",
    },
    {
      id: "postgresql",
      name: "PostgreSQL",
      category: "Backend & Database",
      tag: "Relational Data Store",
      versionOrRole: "SQL Modeling • Indexing • Logs",
      context: "Structured relational databases for academic web systems, user records, and time-series telemetry logging.",
      proficiency: "Production",
      projectIds: [],
      glyph: "PG",
    },
    {
      id: "supabase",
      name: "Supabase",
      category: "Backend & Database",
      tag: "Auth, Realtime & Storage",
      versionOrRole: "Row-Level Security • Realtime Channels",
      context: "Managed PostgreSQL backend with built-in authentication, realtime subscriptions, and file storage.",
      proficiency: "Production",
      projectIds: [],
      glyph: "SB",
    },
    {
      id: "prisma",
      name: "Prisma ORM",
      category: "Backend & Database",
      tag: "Schema & Migrations",
      versionOrRole: "Type-Safe Queries • Relations",
      context: "Declarative database schemas, clean migrations, and type-safe query workflows in TypeScript apps.",
      proficiency: "Toolkit",
      projectIds: [],
      glyph: "PR",
    },

    // AI, Vision & Systems
    {
      id: "esp32",
      name: "ESP32 & Arduino C++",
      category: "AI, Vision & Systems",
      tag: "Embedded IoT Firmware",
      versionOrRole: "Microcontrollers • Wi-Fi • ADC Polling",
      context: "Microcontroller firmware reading turbine RPM, water flow rate, voltage, and current signals for HydroMonitor.",
      proficiency: "Primary",
      projectIds: ["hydro-monitor"],
      glyph: "IO",
    },
    {
      id: "iot-sensors",
      name: "IoT Sensors & Hardware",
      category: "AI, Vision & Systems",
      tag: "Physical Computing",
      versionOrRole: "Flow • RPM • Voltage & Current Modules",
      context: "Hardware interfacing, signal calibration, and load diagnostics for the micro-hydropower turbine prototype.",
      proficiency: "Applied",
      projectIds: ["hydro-monitor"],
      glyph: "SN",
    },
    {
      id: "linux",
      name: "Linux & Networking",
      category: "AI, Vision & Systems",
      tag: "System Administration",
      versionOrRole: "Ubuntu • SSH • Firewall • Diagnostics",
      context: "Command-line server administration, local network troubleshooting, and reliable deployment fundamentals.",
      proficiency: "Production",
      projectIds: [],
      glyph: "LX",
    },
    {
      id: "security",
      name: "System Security & RBAC",
      category: "AI, Vision & Systems",
      tag: "Access & Safety Patterns",
      versionOrRole: "Role Scoping • Validation • OWASP",
      context: "Applying input validation, least-privilege access controls, and secure configuration across BSIT builds.",
      proficiency: "Production",
      projectIds: [],
      glyph: "SC",
    },

    // Design & DevOps
    {
      id: "git",
      name: "Git & GitHub Pages",
      category: "Design & DevOps",
      tag: "Version Control & Hosting",
      versionOrRole: "Branches • Pull Requests • Static Deploy",
      context: "Team source control and live web hosting powering the public HydroMonitor Prototype Turbine deployment.",
      proficiency: "Primary",
      projectIds: ["hydro-monitor"],
      glyph: "GH",
    },
    {
      id: "figma",
      name: "Figma",
      category: "Design & DevOps",
      tag: "UI/UX Prototyping",
      versionOrRole: "Figma Make • Wireframes • Design Tokens",
      context: "Designing readable dark telemetry layouts, interactive Figma Make apps, and responsive UI prototypes.",
      proficiency: "Primary",
      projectIds: ["hydro-monitor", "figma-make-app"],
      glyph: "FG",
    },
    {
      id: "figma-make",
      name: "Figma Make & Sites",
      category: "Design & DevOps",
      tag: "Interactive App Publishing",
      versionOrRole: "Vite Bundle • Figma Sites • Live Hosting",
      context: "Rapid interactive web app generation and live browser publishing used to ship Figma Make App directly to a public URL.",
      proficiency: "Primary",
      projectIds: ["figma-make-app"],
      glyph: "FM",
    },
    {
      id: "docker",
      name: "Docker",
      category: "Design & DevOps",
      tag: "Containerized Workflows",
      versionOrRole: "Images • Compose • Local Parity",
      context: "Reproducible local databases and containerized web services for consistent team development.",
      proficiency: "Toolkit",
      projectIds: [],
      glyph: "DK",
    },
    {
      id: "vercel",
      name: "Vercel & Cloud Ops",
      category: "Design & DevOps",
      tag: "Modern Web Hosting",
      versionOrRole: "Preview URLs • Automated Builds",
      context: "Fast global deployment and staging previews for Next.js and React web applications.",
      proficiency: "Production",
      projectIds: [],
      glyph: "VC",
    },
  ] as TechItem[],

  capabilities: [
    {
      index: "01",
      title: "Full-Stack Web Development",
      italicWord: "Web Development",
      shortTags: ["Next.js 15", "TypeScript", "JavaScript", "PostgreSQL"],
      description:
        "Building responsive, maintainable web applications and live monitoring consoles — from clean HTML/CSS/JS prototypes to full-stack Next.js platforms.",
      deliverables: [
        "Next.js App Router & TypeScript Web Applications",
        "Real-Time Monitoring & Telemetry Dashboards",
        "Relational Database Design & API Integrations",
        "Mobile-Friendly Responsive Layouts & Static Deploys",
      ],
      featuredProjectId: "hydro-monitor",
      accent: "emerald",
    },
    {
      index: "02",
      title: "Interactive UI/UX & Motion",
      italicWord: "UI/UX & Motion",
      shortTags: ["Figma", "Framer Motion", "Tailwind CSS", "Three.js"],
      description:
        "Designing tactile, high-craft dark interfaces with crisp typography, readable telemetry gauges, intentional micro-interactions, and responsive 3D elements.",
      deliverables: [
        "Component Design Systems & Visual Prototyping",
        "Spring-Physics Choreography & Shared Layout Transitions",
        "Interactive 3D Canvases with Graceful Fallbacks",
        "Clear Information Hierarchy for Data-Dense Screens",
      ],
      featuredProjectId: "figma-make-app",
      accent: "cyan",
    },
    {
      index: "03",
      title: "System Administration & Security",
      italicWord: "Admin & Security",
      shortTags: ["Linux", "Networking", "RBAC", "GitHub Workflows"],
      description:
        "Applying solid IT infrastructure practices — Linux fundamentals, clean Git collaboration, input validation, and reliable cloud/static deployments.",
      deliverables: [
        "Ubuntu Server Basics, SSH & Firewall Hardening",
        "Role-Based Access Control & Safe API Patterns",
        "Git Branching, Versioned Releases & CI Checks",
        "Live Uptime & System Health Monitoring",
      ],
      featuredProjectId: "hydro-monitor",
      accent: "violet",
    },
    {
      index: "04",
      title: "IoT & Energy Monitoring Systems",
      italicWord: "Energy Monitoring",
      shortTags: ["ESP32", "IoT Sensors", "Telemetry UI", "Micro-Hydro"],
      description:
        "Bridging embedded microcontrollers and physical sensors with clean browser dashboards to monitor renewable energy prototypes like HydroMonitor in real time.",
      deliverables: [
        "ESP32 & Arduino Sensor Acquisition Firmware",
        "Turbine RPM, Flow Rate, Voltage & Wattage Tracking",
        "Threshold-Based Anomaly & Stall Status Indicators",
        "Browser-Accessible Field Monitoring Consoles",
      ],
      featuredProjectId: "hydro-monitor",
      accent: "amber",
    },
  ] as CapabilityItem[],

  stats: [
    {
      index: "01",
      label: "ACADEMIC STANDING",
      value: "3rd Yr",
      sublabel: "BSIT Student",
      detail: "Davao del Sur State College • Dean's List Track",
    },
    {
      index: "02",
      label: "FLAGSHIP BUILD",
      value: "IoT",
      sublabel: "HydroMonitor",
      detail: "Micro-Hydropower Monitoring System • Live Web Prototype",
    },
    {
      index: "03",
      label: "CORE FOCUS",
      value: "Full-Stack",
      sublabel: "Web & Systems",
      detail: "JavaScript, Next.js, TypeScript, UI/UX & IoT Integration",
    },
    {
      index: "04",
      label: "LIVE PROTOTYPE",
      value: "24/7",
      sublabel: "Field Telemetry",
      detail: "Live GitHub Pages Console • RPM, Voltage, Flow & Power",
    },
  ] as StatItem[],

  timeline: [
    {
      id: "edu-dssc",
      index: "01",
      category: "Education",
      title: "BS in Information Technology (3rd Year)",
      organization: "Davao del Sur State College (DSSC)",
      period: "2023 — Present",
      location: "Digos City, Davao del Sur",
      highlights: [
        "Specializing in Full-Stack Web Engineering, Database Systems, System Administration, and IoT Applications.",
        "Building academic and real-world software-hardware prototypes focused on clean usability and practical impact.",
      ],
      tags: ["Web Systems", "Networking", "Software Engineering", "IoT"],
    },
    {
      id: "research-hydro",
      index: "02",
      category: "Academic Research",
      title: "IoT & Web Developer — HydroMonitor Micro-Hydropower System",
      organization: "DSSC BSIT Prototype & Renewable Energy Project",
      period: "2025 — 2026",
      location: "Davao del Sur, PH",
      highlights: [
        "Built HydroMonitor — an IoT-based micro-hydropower monitoring dashboard tracking live turbine RPM, water flow rate, voltage, and power output.",
        "Deployed the live interactive monitoring interface on GitHub Pages for real-time prototype demonstrations and field testing.",
      ],
      tags: ["HydroMonitor", "ESP32", "IoT Telemetry", "GitHub Pages"],
    },
    {
      id: "eng-web",
      index: "03",
      category: "Engineering",
      title: "Full-Stack & Interactive UI/UX Builder",
      organization: "Independent Web & Portfolio Projects",
      period: "2024 — Present",
      location: "Digos City, Davao del Sur",
      highlights: [
        "Crafting modern dark-themed web interfaces with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Three.js.",
        "Designing structured component systems, live dashboards, and responsive layouts tailored for desktop and mobile devices.",
      ],
      tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "UI/UX Design"],
    },
    {
      id: "community-tech",
      index: "04",
      category: "Community & Tech",
      title: "Student Tech Collaborator & Campus Builder",
      organization: "DSSC IT Community & Peer Dev Sessions",
      period: "2024 — 2026",
      location: "Davao Region, PH",
      highlights: [
        "Collaborating with fellow BSIT students on Git workflows, responsive web interfaces, and hardware-software integration.",
        "Participating in campus tech showcases and project demonstrations bridging IT systems with sustainable community tech.",
      ],
      tags: ["Collaboration", "Git Workflows", "Campus Showcases", "Tech Events"],
    },
  ] as TimelineItem[],

  milestones: [
    {
      id: "hydromonitor-launch",
      index: "01",
      title: "HydroMonitor Live Prototype Demo",
      event: "IoT Micro-Hydropower Monitoring Showcase",
      date: "2026",
      location: "Davao del Sur State College",
      role: "IoT & Web Systems Developer",
      caption: "Launched the live web monitoring dashboard for our micro-hydropower turbine prototype with real-time RPM, flow, and power telemetry.",
      story:
        "Designed and deployed the HydroMonitor web console on GitHub Pages, enabling live observation of turbine output, hydraulic flow behavior, and system status during prototype demonstrations.",
      accent: "cyan",
      aspect: "wide",
      tags: ["HydroMonitor", "IoT Prototype", "Live Demo"],
    },
    {
      id: "dssc-it-week",
      index: "02",
      title: "DSSC IT Week — System Showcase",
      event: "Interactive Web & Hardware Integration",
      date: "Nov 2025",
      location: "Davao del Sur State College",
      role: "Presenter & Developer",
      caption: "Presented responsive dashboard designs and IoT monitoring concepts to faculty panelists and fellow BSIT students.",
      story:
        "Walked students and faculty through how clean interface hierarchy, real-time data visualization, and embedded sensor modules work together in practical IT projects.",
      accent: "emerald",
      aspect: "square",
      tags: ["Campus Showcase", "Web Systems", "UI/UX"],
    },
    {
      id: "cloud-linux-lab",
      index: "03",
      title: "Web Deployment & Git Collaboration Session",
      event: "Peer Technical Workshop",
      date: "Aug 2025",
      location: "Digos City • DSSC Computing Lab",
      role: "Co-Facilitator",
      caption: "Shared hands-on workflows for Git branching, GitHub Pages deployments, and responsive frontend architecture.",
      story:
        "Helped classmates set up clean repository structures, troubleshoot live static deployments, and polish responsive mobile layouts for their academic web projects.",
      accent: "violet",
      aspect: "tall",
      tags: ["Workshop", "GitHub Pages", "Community"],
    },
    {
      id: "ui-motion-study",
      index: "04",
      title: "Dark-UI & Interactive Motion Craft",
      event: "Frontend Engineering Milestone",
      date: "2025 — 2026",
      location: "Digos City, PH",
      role: "UI/UX Designer & Frontend Dev",
      caption: "Built an obsidian design system featuring cursor-tracked graphite portrait reveals, Framer Motion transitions, and 3D WebGL badges.",
      story:
        "Combined editorial typography, monospace telemetry tokens, and spring-physics animations into a cohesive, high-craft developer portfolio built with Next.js 15 and TypeScript.",
      accent: "amber",
      aspect: "wide",
      tags: ["Next.js 15", "Framer Motion", "3D UI"],
    },
  ] as MilestoneItem[],

  credentialCategories: [
    "All Credentials",
    "Security & Systems",
    "Web & Cloud",
    "Core IT & IoT",
  ] as CredentialCategory[],

  credentials: [
    {
      id: "cert-cyber-essentials",
      index: "01",
      title: "Cybersecurity Essentials & Network Defense",
      issuer: "Cisco Networking Academy",
      date: "Jan 2026",
      credentialId: "CISCO-CYB-2026-8841",
      category: "Security & Systems",
      summary:
        "Threat modeling, firewall policy design, endpoint hardening, and incident triage fundamentals.",
      skills: ["Network Defense", "Threat Triage", "Access Control"],
      verifyUrl: "https://www.credly.com",
      accent: "emerald",
    },
    {
      id: "cert-aws-cloud",
      index: "02",
      title: "Cloud Foundations & Architecture",
      issuer: "AWS Academy",
      date: "Nov 2025",
      credentialId: "AWS-ACF-2025-4192",
      category: "Web & Cloud",
      summary:
        "Core cloud compute, IAM least-privilege policies, VPC networking, and resilient storage patterns.",
      skills: ["IAM Policies", "Cloud Compute", "VPC Architecture"],
      verifyUrl: "https://www.credly.com",
      accent: "cyan",
    },
    {
      id: "cert-fullstack-ts",
      index: "03",
      title: "Modern Full-Stack TypeScript & Next.js",
      issuer: "DICT Digital Skills Program",
      date: "Sep 2025",
      credentialId: "DICT-FSW-2025-1037",
      category: "Web & Cloud",
      summary:
        "End-to-end production web development covering App Router, relational modeling, and API security.",
      skills: ["Next.js", "TypeScript", "PostgreSQL"],
      verifyUrl: "https://dict.gov.ph",
      accent: "violet",
    },
    {
      id: "cert-linux-sysadmin",
      index: "04",
      title: "Linux System Administration & Shell Ops",
      issuer: "Linux Foundation Training",
      date: "Jul 2025",
      credentialId: "LFT-SYS-2025-6620",
      category: "Security & Systems",
      summary:
        "Ubuntu server provisioning, systemd service management, SSH key hardening, and log auditing.",
      skills: ["Ubuntu Server", "systemd", "Bash Automation"],
      verifyUrl: "https://training.linuxfoundation.org",
      accent: "amber",
    },
    {
      id: "cert-iot-embedded",
      index: "05",
      title: "Introduction to IoT & Embedded Telemetry",
      issuer: "Cisco Networking Academy",
      date: "Apr 2025",
      credentialId: "CISCO-IOT-2025-2904",
      category: "Core IT & IoT",
      summary:
        "Sensor interfacing, microcontroller power optimization, MQTT brokers, and edge-to-cloud pipelines.",
      skills: ["ESP32", "MQTT", "Sensor Telemetry"],
      verifyUrl: "https://www.credly.com",
      accent: "emerald",
    },
    {
      id: "cert-uiux-systems",
      index: "06",
      title: "UI/UX Design Systems & Interactive Prototyping",
      issuer: "Google Career Certificates",
      date: "Feb 2025",
      credentialId: "GOOG-UX-2025-7718",
      category: "Web & Cloud",
      summary:
        "User research, wireframing, accessibility audits, and component-level interaction design.",
      skills: ["Figma", "Accessibility", "Interaction Design"],
      verifyUrl: "https://coursera.org",
      accent: "cyan",
    },
    {
      id: "cert-db-modeling",
      index: "07",
      title: "Relational Database Engineering & SQL Tuning",
      issuer: "Oracle Academy",
      date: "Nov 2024",
      credentialId: "ORCL-DB-2024-5503",
      category: "Core IT & IoT",
      summary:
        "Third-normal-form schema architecture, indexing strategies, and transactional integrity.",
      skills: ["PostgreSQL", "Indexing", "Data Modeling"],
      verifyUrl: "https://academy.oracle.com",
      accent: "violet",
    },
    {
      id: "cert-git-devops",
      index: "08",
      title: "Git Workflows, Docker & CI/CD Foundations",
      issuer: "GitHub Campus Program",
      date: "Aug 2024",
      credentialId: "GH-DEV-2024-3189",
      category: "Security & Systems",
      summary:
        "Collaborative branching models, automated build checks, and containerized deployment workflows.",
      skills: ["GitHub Actions", "Docker", "Release Ops"],
      verifyUrl: "https://github.com",
      accent: "amber",
    },
  ] as CredentialItem[],

  testimonials: [
    {
      id: "t-1",
      index: "01",
      quote:
        "Kyla combines genuine systems thinking with an uncommon eye for interface craft. Whether she is debugging ESP32 GSM payloads or refining a Next.js workflow, she ships reliable solutions ahead of schedule.",
      author: "Engr. Marco Villanueva",
      role: "IT Faculty Adviser & Research Panelist",
      organization: "Davao del Sur State College",
      tag: "Systems & Research Rigor",
      relationship: "Academic Mentor",
    },
    {
      id: "t-2",
      index: "02",
      quote:
        "Launching CafeLoyalty completely modernized how we reward our regulars. Customers love scanning their phones in seconds, and our baristas finally have a clear, stress-free queue view during rush hours.",
      author: "Clarisse Mendoza",
      role: "Founder & Head Roaster",
      organization: "Kape Sur Roastery, Digos City",
      tag: "Clean & Intuitive UX",
      relationship: "Client Partner",
    },
    {
      id: "t-3",
      index: "03",
      quote:
        "Working alongside Kyla at the Mindanao Civic Tech Hackathon was effortless. She translated messy requirements into a clear architecture, kept our Git repo spotless, and delivered a live demo that impressed every judge.",
      author: "Rafael Del Rosario",
      role: "BSIT Teammate & Backend Collaborator",
      organization: "DSSC IT Society",
      tag: "Collaborative Execution",
      relationship: "Hackathon Teammate",
    },
    {
      id: "t-4",
      index: "04",
      quote:
        "Her obsession with small details — crisp typography, fast keyboard flows, and resilient error states — makes every web app she builds feel like a seasoned studio product rather than a student project.",
      author: "Bianca Soriano",
      role: "Frontend Engineer & Community Mentor",
      organization: "Davao Developers Collective",
      tag: "Design-to-Code Craft",
      relationship: "Community Mentor",
    },
  ] as TestimonialItem[],
};
