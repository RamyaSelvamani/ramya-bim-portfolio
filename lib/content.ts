/**
 * CONTENT SOURCE OF TRUTH
 * ---------------------------------------------------------------------------
 * Every string in this file is taken from, or is a close paraphrase of, the
 * candidate's résumé (Ramya_S_BIM_Automation_Resume.pdf). Nothing here is
 * invented: no metrics, no technologies, no responsibilities, no outcomes.
 *
 * If a value is not in the résumé, it does not appear on the site.
 * ---------------------------------------------------------------------------
 */

/* -------------------------------------------------------------------------- */
/* Identity                                                                    */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Ramya S",
  initials: "RS",
  role: "BIM Automation Developer",
  specialism: "Revit API (C#) Specialist",
  location: "Chennai, Tamil Nadu, India",
  email: "ramyaselvamanisk@gmail.com",
  phone: "+91 8056065865",
  /** Digits only, for the tel: href. */
  phoneHref: "+918056065865",
  linkedin: "https://www.linkedin.com/in/ramya-s-873bb9274",
  linkedinLabel: "linkedin.com/in/ramya-s-873bb9274",
  /** Supplied by the candidate — the résumé does not list a GitHub profile. */
  github: "https://github.com/RamyaSelvamani",
  githubLabel: "github.com/RamyaSelvamani",
  resumePath: "/resume.pdf",
} as const;

/**
 * The hero positioning statement. Condensed from the résumé's Professional
 * Summary — designed so a BIM Manager understands the candidate in one read.
 */
export const heroStatement =
  "I build production Revit API (C#) plug-ins that automate structural formwork — placing plywood, beams and props across wall, column and slab systems, and cutting manual modeling effort significantly.";

/** Résumé Professional Summary, reproduced faithfully. */
export const summary =
  "BIM Automation Developer with 3+ years of software development experience, including over a year specializing in Revit API (C#) plug-in development for structural formwork automation. Currently building production automation tools at LTM, engaged on L&T Construction projects, that streamline plywood, beam, and prop placement across wall, column, and slab formwork systems, cutting manual modeling effort significantly. Strong foundation in full-stack development (Python, C#, PHP/Laravel, ASP.NET), BIM ISO-aligned workflows, and REST API integration, with a focus on translating construction engineering requirements into robust, production-grade BIM software.";

/**
 * The four facts a recruiter should absorb in the first seconds.
 * Every figure below appears verbatim in the résumé.
 */
export const keyFacts = [
  {
    value: "30,000+",
    unit: "lines",
    label: "Production Revit API codebase",
  },
  {
    value: "3",
    unit: "suites",
    label: "Slab, wall and column systems",
  },
  {
    value: "2025–2027",
    unit: "",
    label: "Revit versions supported",
  },
  {
    value: "3+",
    unit: "years",
    label: "Software development experience",
  },
] as const;

/**
 * Supplied directly by the candidate — the résumé does not list languages.
 */
export const languages = ["English", "Tamil"] as const;

/**
 * Availability statement, supplied directly by the candidate.
 * Stated once, in the Contact section, and nowhere else.
 */
export const availability =
  "Open to relocation and international opportunities.";

/* -------------------------------------------------------------------------- */
/* Technical expertise — résumé "BIM & Automation Skills"                      */
/* -------------------------------------------------------------------------- */

export interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
}

export const expertise: ExpertiseArea[] = [
  {
    id: "revit-api",
    title: "Revit API (C#)",
    description:
      "Plug-in architecture, family placement, geometry and parameter manipulation.",
  },
  {
    id: "formwork",
    title: "Formwork Automation",
    description:
      "Wall, column and slab (drop panel) formwork systems, quantity take-off, scheduling.",
  },
  {
    id: "iso",
    title: "BIM ISO Standards & Compliance",
    description:
      "Aligning automation workflows and model outputs with ISO BIM standards.",
  },
  {
    id: "revit-ui",
    title: "Revit UI Development",
    description:
      "WPF / WinForms ribbon panels and engineer-facing automation controls.",
  },
  {
    id: "deployment",
    title: "Deployment & Versioning",
    description:
      "NSIS installer scripting, auto-update pipelines, multi-version Revit support (2025–2027).",
  },
  {
    id: "data-integration",
    title: "BIM Data Integration",
    description:
      "FastAPI-based REST APIs for Revit ↔ external system data exchange.",
  },
];

/* -------------------------------------------------------------------------- */
/* Professional experience                                                     */
/* -------------------------------------------------------------------------- */

export interface Role {
  id: string;
  title: string;
  company: string;
  client?: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export const experience: Role[] = [
  {
    id: "ltm",
    title: "BIM Automation Developer",
    company: "LTM",
    client: "L&T Construction",
    period: "Jun 2025 – Present",
    current: true,
    highlights: [
      "Developed and maintain a suite of Revit API (C#) plug-ins (SlabFlexSystem, WallFlexSystem, ColumnFlexSystem) automating horizontal and vertical formwork workflows across a 30,000+ line codebase, drastically cutting manual modeling effort.",
      "Engineered automated placement algorithms for plywood, secondary/primary beams, props, four-way heads, and tripods, using face-hosted family placement, FilteredElementCollector queries, and polygon ray-casting for boundary and drop-panel zone detection.",
      "Designed a two-phase plan-then-place architecture with interval-based structural obstruction avoidance, improving placement accuracy and eliminating fallback errors between main slab and drop panel processing.",
      "Built WPF/WinForms UI panels inside Revit that give structural and formwork engineers intuitive controls for the automation tools, driving adoption across engineering teams.",
      "Improved plug-in performance by replacing per-loop FilteredElementCollector rebuilds with pre-built HashSet lookups, and parallelized external BIM data-service calls using Task.WhenAll with SemaphoreSlim-based concurrency.",
      "Explored and integrated FastAPI-based REST APIs to enable structured BIM data exchange between Revit plug-ins and external systems.",
      "Built and refined an NSIS-based installer with self-elevation, domain-restricted enterprise access, and SharePoint/OneDrive-based auto-update checks for streamlined firm-wide deployment.",
      "Leading migration of the plug-in suite from .NET Framework 4.8 to .NET 8 to support Revit 2025/2026/2027 compatibility.",
      "Collaborate directly with structural and formwork engineers to gather domain requirements and translate them into production-grade automation software.",
    ],
  },
  {
    id: "avenir",
    title: "Software Developer",
    company: "Avenir Innovative",
    client: "NIC",
    period: "Dec 2024 – Jun 2025",
    highlights: [
      ".NET Web Application: Built a configurable web-scraping platform allowing users to define scraping categories and generate customizable reports (format, layout, content).",
      "Python Web Scraping Tool: Engineered a scraping system with Beautiful Soup, Requests, and Selenium to extract software version data across multiple sites, including pagination handling for dynamic pages.",
      "Automated JSON data generation with validation methods, reducing data errors by 20% and enabling seamless third-party API integration.",
      "Optimized scraping performance with multiprocessing and asyncio for parallel execution, cutting overall scraping time by 40%.",
    ],
  },
  {
    id: "ventureit",
    title: "Software Developer",
    company: "VentureIT",
    client: "NIC",
    period: "Dec 2023 – Nov 2024",
    highlights: [
      "Built a fully dynamic ticket-raising module in Laravel Livewire with real-time form validation, streamlining ticket creation for back-office users.",
      "Designed a PostgreSQL database structure for dynamic form data and complex ticket-tracking workflows; custom queries improved unresolved-ticket retrieval time by 25%.",
      "Deployed Laravel and Python applications on Ubuntu Linux servers, configuring Nginx, Apache, PostgreSQL, and MySQL.",
    ],
  },
  {
    id: "ltimindtree",
    title: "Trainee Developer — Internship",
    company: "LTI Mindtree",
    period: "Dec 2022 – Jun 2023",
    highlights: [
      "Supported the SSC Payroll System (ASP.NET MVC, SQL Server); updated login form security and queried SQL Server via Entity Framework for credential validation.",
      "Developed client profile card and payroll view features for employee information, salary calculation, and reporting.",
    ],
  },
  {
    id: "revolite",
    title: "Front-End Developer — Internship",
    company: "Revolite Info Tech Pvt Ltd",
    period: "Aug 2022 – Sep 2022",
    highlights: [
      "Designed a school web application (ASP.NET, HTML, CSS, Bootstrap, JavaScript) with academic program listings and institutional information pages.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Technical skills — résumé "Technical Skills"                                */
/* -------------------------------------------------------------------------- */

export const skillGroups = [
  {
    id: "languages",
    label: "Languages",
    items: ["C#", "Python", "PHP", "SQL"],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    items: [
      "ASP.NET MVC",
      "Laravel (Livewire)",
      "Django",
      "FastAPI",
      "Entity Framework",
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: ["SQL Server", "PostgreSQL", "MySQL"],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    items: [
      "Git",
      "Linux (Ubuntu) server deployment",
      "Nginx / Apache",
      "Selenium",
      "Beautiful Soup",
    ],
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Education, certifications, interests                                        */
/* -------------------------------------------------------------------------- */

export const education = [
  {
    id: "msc",
    qualification: "M.Sc. Information Technology",
    result: "92%",
    distinction: "Madras University — 3rd Rank Holder",
    institution: "Dr. MGR Janaki College for Women, Chennai",
  },
  {
    id: "bsc",
    qualification: "B.Sc. Statistics",
    result: "80%",
    institution: "SDNB Vaishnav College for Women, Chennai",
  },
] as const;

export const certifications = [
  "Revit Software",
  "FastAPI",
  "Certified Python Developer Trainee",
  "Career Edge Online Course",
  "Python: Beginners to Data Analysis",
] as const;

export const interests = [
  {
    title: "2D to 3D Automation",
    description:
      "Exploring automated generation of 3D BIM models from 2D drawings and data.",
  },
  {
    title: "Competitive Programming",
    description: "HackerRank, Codewars.",
  },
  {
    title: "Open-Source Contribution",
    description: "Python and Laravel-based projects.",
  },
  {
    title: "Linux System Administration",
    description: "Setting up, securing, and automating Linux environments.",
  },
] as const;
