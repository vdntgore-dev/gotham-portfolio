// ============================================================
// WAYNE TECH PORTFOLIO — DEFAULT DATA
// Edit here OR use the in-browser Batcomputer Edit Mode.
// All changes sync with localStorage automatically.
// ============================================================

export interface Project {
  id: string;
  title: string;
  codename: string;
  description: string;
  summary: string;
  tags: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  features: string[];
  architecture: string;
  challenges: string[];
}

export interface Skill {
  name: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  skills: Skill[];
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  type: "hackathon" | "achievement" | "milestone";
}

export interface SocialLink {
  name: string;
  url: string;
  iconName: string;
}

export interface GitRepository {
  name: string;
  url: string;
  language: string | null;
  isFork: boolean;
}

export interface OpenSourcePullRequest {
  taskId: string;
  number: number;
  title: string;
  url: string;
}

export interface PortfolioData {
  name: string;
  headline: string;
  bio: string;
  statusBadge: string;
  ctaText: string;
  resumeUrl: string;
  email: string;
  commsIntro: string;
  projects: Project[];
  skillCategories: SkillCategory[];
  timeline: TimelineEntry[];
  socialLinks: SocialLink[];
}

export const SOCIAL_PROFILE_URLS = {
  github: "https://github.com/vdntgore-dev",
  linkedin: "https://www.linkedin.com/in/vedant-gore-673915430/",
  codeforces: "https://codeforces.com/profile/VedantPopatGore",
  x: "https://x.com/VedantPopatGore",
};

export const PROJECT_LIVE_URLS = {
  llmPipelineExplorer: "https://vedantgore.vercel.app/",
};

export const PUBLIC_GIT_REPOSITORIES: GitRepository[] = [
  {
    name: "gotham-portfolio",
    url: "https://github.com/vdntgore-dev/gotham-portfolio",
    language: "TypeScript",
    isFork: false,
  },
  {
    name: "perplexity-explorer",
    url: "https://github.com/vdntgore-dev/perplexity-explorer",
    language: "HTML",
    isFork: false,
  },
  {
    name: "ML-CaPsule",
    url: "https://github.com/vdntgore-dev/ML-CaPsule",
    language: "Jupyter Notebook",
    isFork: true,
  },
];

export const SAI_PULL_REQUESTS: OpenSourcePullRequest[] = [
  {
    taskId: "R41-T051",
    number: 98,
    title: "Add regression dataset schema validator",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/98",
  },
  {
    taskId: "R41-T052",
    number: 97,
    title: "Add deterministic leakage-free split manifest",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/97",
  },
  {
    taskId: "R41-T053",
    number: 96,
    title: "Add training-mean regression baseline",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/96",
  },
  {
    taskId: "R41-T054",
    number: 95,
    title: "Add explicit metric correctness fixture",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/95",
  },
  {
    taskId: "R41-T055",
    number: 94,
    title: "Add training-only preprocessing fixture",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/94",
  },
  {
    taskId: "R41-T056",
    number: 93,
    title: "Add bounded classification smoke fixture",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/93",
  },
  {
    taskId: "R41-T057",
    number: 92,
    title: "Add reproducible time-series configuration fixture",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/92",
  },
  {
    taskId: "R41-T058",
    number: 91,
    title: "Add clustering error-analysis fixture",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/91",
  },
  {
    taskId: "R41-T059",
    number: 90,
    title: "Test time-series forecasting interface robustness",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/90",
  },
  {
    taskId: "R41-T060",
    number: 89,
    title: "Add saved topic-clustering pipeline interface",
    url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/89",
  },
];

export const PERPLEXITY_EXPLORER_PROJECT: Project = {
  id: "proj-5",
  title: "Perplexity Explorer",
  codename: "LANTERN",
  description:
    "An interactive browser-based lab that uses DistilGPT-2 to reveal token probabilities, sentence perplexity, and next-token predictions.",
  summary:
    "Problem: Language-model confidence is difficult to interpret from a sentence alone. Solution: Visualize each token's probability and next-token predictions, then experiment with perplexity by hand.",
  tags: ["AI/ML"],
  techStack: ["JavaScript", "Transformers.js", "DistilGPT-2", "HTML", "CSS"],
  githubUrl: "https://github.com/vdntgore-dev/perplexity-explorer",
  liveUrl: "https://vdntgore-dev.github.io/perplexity-explorer/?v=05cec9e",
  imageUrl: "",
  features: [
    "Calculate sentence perplexity with DistilGPT-2",
    "Inspect token-by-token probabilities",
    "View the model's top next-token predictions",
    "Experiment with a manual probability simulator",
  ],
  architecture:
    "Transformers.js loads the tokenizer and quantized DistilGPT-2 model in the browser, then renders token probabilities and predictions client-side.",
  challenges: [
    "Run language-model inference directly in the browser",
    "Explain perplexity with token-level probability visualizations",
    "Keep the manual simulator usable without downloading the model",
  ],
};

export const defaultPortfolioData: PortfolioData = {
  name: "Vedant Gore",
  headline:
    "Computer Science & AI/ML Undergraduate Building Intelligent Systems & Full-Stack Applications",
  bio: "Problem-solver, competitive programmer, and hackathon builder. I design resilient full-stack architectures and deploy intelligent ML pipelines—turning complex algorithmic challenges into production-grade software.",
  statusBadge: "// WAYNE_TECH_OS v2.6 // ONLINE",
  ctaText: "Access Case Files",
  resumeUrl: "#",
  email: "vedant@waynetech-dev.io",
  commsIntro:
    "Available for software engineering internships, AI/ML research collaborations, and competitive hackathon squads. Transmit an encrypted message or copy my direct frequency below.",

  projects: [
    {
      id: "proj-1",
      title: "LLM Pipeline Explorer",
      codename: "ORACLE",
      description:
        "An interactive visual debugger for large language model inference pipelines. Trace token probability flows, attention heads, latency bottlenecks, and RAG retrieval steps in real time.",
      summary:
        "Problem: LLM chains behave like opaque black boxes during multi-step retrieval. Solution: Real-time WebSocket tracer visualizing token probabilities, RAG chunks, and attention weights.",
      tags: ["AI/ML", "Full-Stack"],
      techStack: ["Python", "FastAPI", "React", "D3.js", "PyTorch", "WebSocket"],
      githubUrl: SOCIAL_PROFILE_URLS.github,
      liveUrl: PROJECT_LIVE_URLS.llmPipelineExplorer,
      imageUrl: "",
      features: [
        "Real-time attention head & token probability heatmap",
        "Step-by-step RAG retrieval & prompt diff debugger",
        "Token-level latency & KV-cache memory telemetry",
        "Prompt injection & guardrail stress-test sandbox",
        "One-click execution trace export to JSON/CSV",
      ],
      architecture:
        "FastAPI async workers stream PyTorch forward-hook telemetry over WebSockets to a React + D3.js canvas. Zero-copy ring buffers prevent backpressure during high-throughput token generation.",
      challenges: [
        "Streaming high-frequency attention matrices without dropping UI frames",
        "Rendering interactive 12-layer attention graphs smoothly with D3 canvas",
        "Synchronizing distributed inference state across concurrent requests",
      ],
    },
    PERPLEXITY_EXPLORER_PROJECT,
  ],

  skillCategories: [
    {
      id: "cat-1",
      title: "Languages",
      iconName: "Code2",
      skills: [
        { name: "Python" },
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "C++" },
        { name: "Java" },
        { name: "SQL" },
        { name: "Rust" },
      ],
    },
    {
      id: "cat-2",
      title: "AI & Machine Learning",
      iconName: "Brain",
      skills: [
        { name: "PyTorch" },
        { name: "TensorFlow" },
        { name: "scikit-learn" },
        { name: "Hugging Face" },
        { name: "LangChain" },
        { name: "OpenCV" },
        { name: "NumPy" },
        { name: "Pandas" },
      ],
    },
    {
      id: "cat-3",
      title: "Web Development",
      iconName: "Globe",
      skills: [
        { name: "Next.js" },
        { name: "React" },
        { name: "Tailwind CSS" },
        { name: "Node.js" },
        { name: "FastAPI" },
        { name: "PostgreSQL" },
        { name: "Prisma" },
        { name: "Redis" },
        { name: "MongoDB" },
      ],
    },
    {
      id: "cat-4",
      title: "Tools & Version Control",
      iconName: "Wrench",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "Linux" },
        { name: "GitHub Actions" },
        { name: "AWS" },
        { name: "Vercel" },
        { name: "Figma" },
      ],
    },
  ],

  timeline: [
    {
      id: "tl-1",
      date: "NOV 2026",
      title: "HackMIT — Grand Prize Winner",
      description:
        "Engineered an AI-powered accessibility platform converting live technical lectures into structured interactive study graphs using ASR and quantized LLMs. Placed 1st out of 200+ teams.",
      type: "hackathon",
    },
    {
      id: "tl-2",
      date: "SEP 2026",
      title: "Codeforces Expert (1680+ Rating)",
      description:
        "Reached Expert tier on Codeforces across 45+ rated contests, specializing in graph algorithms, segment trees, and dynamic programming optimizations.",
      type: "achievement",
    },
    {
      id: "tl-3",
      date: "JUN 2026",
      title: "Google Summer of Code — ML Contributor",
      description:
        "Selected as a GSoC contributor for an open-source deep learning ecosystem. Rewrote async dataset prefetching pipelines, cutting epoch startup latency by 40%.",
      type: "milestone",
    },
    {
      id: "tl-4",
      date: "MAR 2026",
      title: "TreeHacks @ Stanford — Best AI/ML Hack",
      description:
        "Built a low-latency sign-language-to-speech translator powered by MediaPipe landmarks and a custom lightweight Transformer encoder achieving 94% live accuracy.",
      type: "hackathon",
    },
    {
      id: "tl-5",
      date: "JAN 2026",
      title: "Undergraduate Research Publication",
      description:
        "Co-authored a workshop paper investigating linear-complexity sparse attention mechanisms for edge-deployed NLP inference.",
      type: "achievement",
    },
  ],

  socialLinks: [
    {
      name: "GitHub",
      url: SOCIAL_PROFILE_URLS.github,
      iconName: "Github",
    },
    {
      name: "LinkedIn",
      url: SOCIAL_PROFILE_URLS.linkedin,
      iconName: "Linkedin",
    },
    {
      name: "Codeforces",
      url: SOCIAL_PROFILE_URLS.codeforces,
      iconName: "Trophy",
    },
    { name: "Twitter / X", url: SOCIAL_PROFILE_URLS.x, iconName: "Twitter" },
  ],
};
