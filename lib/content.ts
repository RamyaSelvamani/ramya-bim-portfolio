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
  specialism: "Revit API (C#) Plug-in Development",
  location: "Chennai, Tamil Nadu, India",
  email: "ramyaselvamanisk@gmail.com",
  phone: "+91 8056065865",
  /** Digits only, for the tel: href. */
  phoneHref: "+918056065865",
  linkedin: "https://www.linkedin.com/in/ramya-s-873bb9274",
  linkedinLabel: "linkedin.com/in/ramya-s-873bb9274",
  resumePath: "/resume.pdf",
} as const;

/**
 * Hero positioning statement.
 *
 * Leads with the transferable engineering capability — Revit API plug-in
 * development and BIM workflow automation — with the formwork domain as
 * supporting context rather than the identity. Every claim is carried by the
 * résumé: "cutting manual modeling effort significantly", "improving placement
 * accuracy", and "aligning automation workflows and model outputs with ISO BIM
 * standards".
 */
export const heroStatement =
  "I build custom Revit API (C#) plug-ins that automate repetitive BIM workflows and significantly reduce manual modeling effort.";

/**
 * Second-rank supporting sentence. Splitting the statement gives the hero a
 * hierarchy — a recruiter reads the first line and can stop there.
 */
export const heroSupport =
  "Production-ready automation for structural formwork — walls, columns, slabs, plywood, beams and props — delivering faster, more accurate and standardised Revit output.";

/**
 * Capability chips for the first-glance scan. Each is a résumé term: these are
 * the words a BIM Developer posting is screened against.
 */
export const heroCapabilities = [
  "Revit API",
  "C#",
  ".NET",
  "WPF / WinForms",
  "REST APIs",
  "Python",
] as const;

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
    label: "Plug-in suites in production",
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
    id: "revit-ui",
    title: "Revit UI Development",
    description:
      "WPF / WinForms ribbon panels and engineer-facing automation controls.",
  },
  {
    id: "data-integration",
    title: "BIM Data Integration",
    description:
      "FastAPI-based REST APIs for Revit ↔ external system data exchange.",
  },
  {
    id: "iso",
    title: "BIM ISO Standards & Compliance",
    description:
      "Aligning automation workflows and model outputs with ISO BIM standards.",
  },
  {
    id: "deployment",
    title: "Deployment & Versioning",
    description:
      "NSIS installer scripting, auto-update pipelines, multi-version Revit support (2025–2027).",
  },
  {
    id: "formwork",
    title: "Formwork Automation",
    description:
      "Wall, column and slab (drop panel) formwork systems, quantity take-off, scheduling.",
  },
];

/* -------------------------------------------------------------------------- */
/* Professional experience                                                     */
/*                                                                             */
/* One line per role. The résumé PDF carries the full bullet list; repeating   */
/* it here would make the page a document rather than a summary.               */
/* -------------------------------------------------------------------------- */

export interface Role {
  id: string;
  title: string;
  company: string;
  client?: string;
  period: string;
  current?: boolean;
  summary: string;
}

export const experience: Role[] = [
  {
    id: "ltm",
    title: "BIM Automation Developer",
    company: "LTM",
    client: "L&T Construction",
    period: "Jun 2025 – Present",
    current: true,
    summary:
      "Revit API (C#) plug-in suite automating horizontal and vertical formwork across a 30,000+ line codebase, cutting manual modeling effort.",
  },
  {
    id: "avenir",
    title: "Software Developer",
    company: "Avenir Innovative",
    client: "NIC",
    period: "Dec 2024 – Jun 2025",
    summary:
      "Configurable .NET web-scraping platform and a Python scraping system with Beautiful Soup, Requests and Selenium; cut scraping time by 40%.",
  },
  {
    id: "ventureit",
    title: "Software Developer",
    company: "VentureIT",
    client: "NIC",
    period: "Dec 2023 – Nov 2024",
    summary:
      "Dynamic ticket-raising module in Laravel Livewire with a PostgreSQL schema for ticket-tracking workflows; improved retrieval time by 25%.",
  },
  {
    id: "ltimindtree",
    title: "Trainee Developer — Internship",
    company: "LTI Mindtree",
    period: "Dec 2022 – Jun 2023",
    summary:
      "Supported the SSC Payroll System in ASP.NET MVC and SQL Server, querying via Entity Framework.",
  },
  {
    id: "revolite",
    title: "Front-End Developer — Internship",
    company: "Revolite Info Tech Pvt Ltd",
    period: "Aug 2022 – Sep 2022",
    summary:
      "School web application in ASP.NET, HTML, CSS, Bootstrap and JavaScript.",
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
