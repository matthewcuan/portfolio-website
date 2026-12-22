// All site copy lives here.

const content = {
  headline: "Software engineer building AI systems at CoStar Group.",
  intro: [
    "I'm Matthew. I build backend services that put language models to work, and the evaluations that show whether they can be trusted.",
    "Before CoStar I spent three years at 90meter, where I led smart card middleware running on more than 1.5 million desktops. I'm also working toward a master's in computer science at Georgia Tech, specializing in AI.",
  ],
  email: "matthewcuan@gmail.com",
  links: {
    github: "https://github.com/matthewcuan/",
    linkedin: "https://www.linkedin.com/in/matthew-cuan/",
    resume: import.meta.env.VITE_RESUME_URL || "/matthew-cuan-resume.pdf",
  },

  jobs: [
    {
      company: "CoStar Group",
      roles: ["Software Engineer II"],
      period: "August 2026 to now",
      summary: "Built a production RAG API that supports several types of marketing content, retrieving comparable listings suited to each one.",
      figures: [
        { value: "~90%", label: "less jargon, at a similar verified-fact rate" },
        { value: "0.86", label: "LLM judge agreement (κ), against a 0.75 target" },
      ],
      points: [
        "Built LLM-as-judge, withheld-fact and Promptfoo regression evaluations, with the agreement threshold set before testing.",
        "Used the results to improve prompts, retrieval ranking and data selection.",
      ],
      stack: ["C#", ".NET 10", "AWS Lambda", "Amazon Bedrock", "Titan Text Embeddings", "Promptfoo"],
    },
    {
      company: "90meter",
      roles: ["Lead Software Engineer, 2025 to 2026", "Software Engineer, 2023 to 2025"],
      summary: "Led development of smart card middleware for Windows, after two years building web and API software for certificate management.",
      figures: [
        { value: "1.5M+", label: "desktops running it" },
        { value: "70%", label: "faster from development to test" },
        { value: "~40%", label: "fewer support tickets" },
      ],
      points: [
        "Mentored three engineers through design, reviews and releases.",
        "Built and maintained 100+ Python API endpoints, integrating SQL, Active Directory, certificate parsing and audit logging.",
        "Developed an operator dashboard with searchable inventory, reporting and automated regression tests.",
        "Automated build, test and QA handoff with Jenkins, and improved deployment and documentation.",
      ],
      stack: ["C#", "Python", "C++", ".NET Framework", "WinForms", "Jenkins"],
    },
  ],

  masters: {
    school: "Georgia Tech",
    degree: "M.S. Computer Science, AI specialization",
    period: "Expected 2028",
    summary: "I'm taking the online master's (OMSCS) alongside full-time work. These are two projects from it so far.",
  },
  projects: {
    arc: {
      name: "ARC-AGI agent",
      course: "Knowledge-Based AI, 2026",
      result: "45 of 48",
      resultLabel: "hidden test puzzles solved",
      summary: "ARC puzzles test abstract reasoning. My agent reads a few before-and-after grids, works out the rule, and applies it to a new one. It uses 38 hand-built rule types and no neural network.",
      prompt: "Try one yourself.",
    },
    trading: {
      name: "ML trading platform",
      course: "Machine Learning for Trading, 2026",
      summary: "Processes historical market data and backtests Q-learning, decision tree and KNN strategies on AWS. Strategies are compared on Sharpe ratio, volatility and risk-adjusted return.",
    },
  },
  bachelors: {
    school: "UC Berkeley",
    degree: "B.A. Integrative Biology, minor in Education",
    period: "2022",
    summary: "I also took data structures, software engineering and computational data science.",
  },

  skills: {
    Languages: ["Python", "C#", "JavaScript", "Java", "C++", "SQL"],
    AI: ["RAG", "LLM evaluation", "Amazon Bedrock", "Embeddings"],
    Cloud: ["AWS Lambda", "EC2", "Terraform", "Azure DevOps", "Jenkins", "Linux"],
    Libraries: [".NET", "pandas", "NumPy", "Bootstrap"],
  },
};

export default content;
