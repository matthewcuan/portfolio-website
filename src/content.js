// All site copy lives here. Every design reads from this one file.

const content = {
  name: "Matthew Cuan",
  // TODO(Matthew): confirm title, start date and team for CoStar.
  role: "Software Engineer",
  employer: "CoStar Group",
  intro:
    "I build reliable software across backend services, security systems and internal tooling. I work at CoStar Group and I'm finishing a master's in computer science at Georgia Tech.",
  email: "matthewcuan@gmail.com",
  links: {
    github: "https://github.com/matthewcuan/",
    linkedin: "https://www.linkedin.com/in/matthew-cuan/",
    resume: import.meta.env.VITE_RESUME_URL || "/matthew-cuan-resume.pdf",
  },

  jobs: [
    {
      id: "costar",
      company: "CoStar Group",
      role: "Software Engineer",
      period: "2026 to now",
      summary:
        "I joined CoStar Group in 2026. The company runs real estate data and marketplaces, including CoStar, LoopNet, Apartments.com and Homes.com.",
      points: [],
      stack: [],
    },
    {
      id: "lead",
      company: "90meter",
      role: "Lead Software Engineer",
      period: "2025 to 2026",
      summary:
        "Owned Windows smart card middleware across minidriver, desktop app, service and token management for 1.5M+ endpoints.",
      points: [
        "Led 3 engineers technically across middleware development, PR review, mentoring, release decisions, QA triage and customer escalations.",
        "Shipped weekly release candidates and customer-targeted production builds, owning release validation, QA handoff and escalations.",
        "Built a Jenkins CI/CD pipeline automating build, testing, deployment, versioning and QA handoff, which cut development-to-test turnaround by 70%.",
        "Reduced support tickets by about 40% through deployment automation, standardized QA and support documentation, and a better release process.",
        "Prototyped a post-quantum cryptography applet to evaluate next-generation standards for smart card systems.",
      ],
      stack: ["C#", "C++", "Java", ".NET Framework 4.8", "WinForms", "Jenkins", "RPC", "Codex", "Claude Code", "GitHub Copilot"],
    },
    {
      id: "engineer",
      company: "90meter",
      role: "Software Engineer",
      period: "2023 to 2025",
      summary: "Built enterprise PKI and authentication software across web, backend and infrastructure.",
      points: [
        "Built and maintained 100+ Python REST API endpoints for PKI workflows: certificate issuance, token lifecycle, audit, inventory and reporting.",
        "Integrated SQL databases, LDAP/Active Directory, X.509 certificate parsing, RBAC and audit logging.",
        "Delivered an operator-facing web dashboard with searchable PKI inventory, audit and reporting views, PDF export and automated Python regression tests.",
        "Added workflows to view and remove certificate-to-user associations for smart card sign-in on non-domain Windows machines.",
      ],
      stack: ["Python", "JavaScript", "SQL", "LDAP/Active Directory", "nginx", "Linux"],
    },
  ],

  figures: [
    { value: "1.5M+", label: "endpoints running the middleware I owned" },
    { value: "70%", label: "faster turnaround from development to test" },
    { value: "40%", label: "fewer support tickets, approximately" },
    { value: "100+", label: "Python API endpoints built and maintained" },
  ],

  masters: {
    school: "Georgia Institute of Technology",
    degree: "M.S. Computer Science",
    program: "Online Master of Science in Computer Science (OMSCS)",
    focus: "Artificial Intelligence specialization",
    period: "Expected 2027",
    summary:
      "Georgia Tech's online master's is a 30-credit computer science degree. I'm taking the Artificial Intelligence specialization alongside full-time engineering work.",
    courses: [
      {
        id: "kbai",
        code: "CS 7637",
        name: "Knowledge-Based AI",
        term: "Summer 2026",
        project: "ARC-AGI agent",
        summary:
          "An agent that solves abstract visual puzzles. It reads a few before-and-after grids, infers the rule, and applies it to a grid it hasn't seen.",
        detail:
          "38 hand-built rule families covering symmetry, object movement, counting, drawing and pattern generation. No neural network.",
        result: "45 of 48",
        resultLabel: "hidden test puzzles solved",
        stack: ["Python", "NumPy"],
      },
      {
        id: "ml4t",
        code: "CS 7646",
        name: "Machine Learning for Trading",
        term: "Spring 2026",
        project: "ML trading strategy platform",
        summary:
          "A trading analytics platform that processes historical market data, then simulates and evaluates portfolio strategies.",
        detail:
          "Modular pipelines for data ingestion, strategy evaluation and backtesting, run on demand on AWS. Strategies are judged on Sharpe ratio, volatility and risk-adjusted return.",
        result: "3 learners",
        resultLabel: "Q-learning, decision trees and KNN",
        stack: ["Python", "pandas", "NumPy", "AWS"],
      },
    ],
  },

  bachelors: {
    school: "University of California, Berkeley",
    degree: "B.A. Integrative Biology",
    period: "May 2022",
    courses: [
      "Data Structures and Programming Methodology (CS 61BL)",
      "Introduction to Software Engineering (CS 169A)",
      "Computational Structures in Data Science (CS 88)",
    ],
  },

  skills: {
    Languages: ["Python", "C#", "JavaScript", "TypeScript", "Java", "C++", "SQL"],
    Frameworks: [".NET", "WinForms", "React", "pandas", "NumPy", "Bootstrap"],
    "Cloud and tools": ["AWS", "Jenkins", "Git", "Linux", "nginx"],
    Data: ["REST APIs", "SQL databases", "LDAP/Active Directory"],
  },
  credentials: ["CompTIA Security+", "US Secret security clearance"],
};

export default content;
