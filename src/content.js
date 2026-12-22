// All site copy lives here.

const content = {
  headline: "Software engineer building AI systems at CoStar Group.",
  intro: "Previously led smart card middleware on 1.5M+ desktops. Studying AI at Georgia Tech.",
  email: "matthewcuan@gmail.com",
  links: {
    github: "https://github.com/matthewcuan/",
    linkedin: "https://www.linkedin.com/in/matthew-cuan/",
    resume: import.meta.env.VITE_RESUME_URL || "/matthew-cuan-resume.pdf",
  },

  card: {
    first: "Matthew",
    last: "Cuan",
    front: { Role: "Software Engineer II", Employer: "CoStar Group", Since: "2026" },
    back: {
      Languages: "Python, C#, JavaScript, Java, C++, SQL",
      Studying: "M.S. Computer Science, Georgia Tech",
      "If found, return to": "matthewcuan@gmail.com",
    },
  },

  jobs: [
    {
      company: "CoStar Group",
      roles: ["Software Engineer II"],
      period: "August 2026 to now",
      summary: "Built a production RAG API that retrieves comparable listings for marketing content.",
      figures: [
        { value: "~90%", label: "less jargon, at a similar verified-fact rate" },
        { value: "0.86", label: "LLM judge agreement (κ), against a 0.75 target" },
      ],
      points: [
        "Built LLM-as-judge, withheld-fact and Promptfoo regression evaluations.",
        "Used the results to tune prompts, retrieval ranking and data selection.",
      ],
      stack: ["C#", ".NET 10", "AWS Lambda", "Amazon Bedrock", "Titan Text Embeddings", "Promptfoo"],
    },
    {
      company: "90meter",
      roles: ["Lead Software Engineer, 2025 to 2026", "Software Engineer, 2023 to 2025"],
      summary: "Led development of smart card middleware for Windows.",
      figures: [
        { value: "1.5M+", label: "desktops running it" },
        { value: "70%", label: "faster from development to test" },
        { value: "~40%", label: "fewer support tickets" },
      ],
      points: [
        "Mentored three engineers through design, reviews and releases.",
        "Built 100+ Python API endpoints and a searchable inventory dashboard.",
        "Automated build, test and QA handoff with Jenkins.",
      ],
      stack: ["C#", "Python", "C++", ".NET Framework", "WinForms", "Jenkins"],
    },
  ],

  masters: {
    school: "Georgia Tech",
    degree: "M.S. Computer Science, AI specialization",
    period: "Expected 2028",
  },
  projects: {
    arc: {
      name: "ARC-AGI agent",
      course: "Knowledge-Based AI, 2026",
      result: "45 of 48",
      resultLabel: "hidden test puzzles solved",
      summary: "It works out a puzzle's rule from a few examples, with 38 hand-built rule types and no neural network.",
      prompt: "Try one yourself.",
    },
    trading: {
      name: "ML trading platform",
      course: "Machine Learning for Trading, 2026",
      summary: "Backtests Q-learning, decision tree and KNN strategies on historical market data, running on AWS.",
    },
  },
  bachelors: {
    school: "UC Berkeley",
    degree: "B.A. Integrative Biology, minor in Education",
    period: "2022",
    summary: "Also took data structures, software engineering and computational data science.",
  },

  skills: {
    Languages: ["Python", "C#", "JavaScript", "Java", "C++", "SQL"],
    AI: ["RAG", "LLM evaluation", "Amazon Bedrock", "Embeddings"],
    Cloud: ["AWS Lambda", "EC2", "Terraform", "Azure DevOps", "Jenkins", "Linux"],
    Libraries: [".NET", "pandas", "NumPy", "Bootstrap"],
  },
};

export default content;
