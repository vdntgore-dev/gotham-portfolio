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
    {
      id: "proj-2",
      title: "Algorithm Visualizer",
      codename: "ENIGMA",
      description:
        "An interactive computer science workbench that animates pathfinding, graph traversal, sorting, and dynamic programming algorithms step-by-step with custom graph editors and complexity metrics.",
      summary:
        "Problem: Static textbook diagrams hide algorithmic state transitions. Solution: Deterministic frame-by-frame execution engine with an interactive graph builder and Big-O telemetry.",
      tags: ["Algorithms", "Full-Stack"],
      techStack: ["TypeScript", "Next.js", "Tailwind CSS", "Canvas API", "Zustand"],
      githubUrl: SOCIAL_PROFILE_URLS.github,
      liveUrl: "https://example.com",
      imageUrl: "",
      features: [
        "20+ animated algorithms (Dijkstra, A*, Tarjan SCC, DP tables, Quicksort)",
        "Interactive drag-and-drop weighted graph & maze builder",
        "Time-travel scrubber (step forward/backward, adjustable tick speed)",
        "Live recursion call-stack & memory complexity readout",
        "Shareable encoded graph & state snapshots via URL",
      ],
      architecture:
        "Algorithms yield immutable execution frames into a Zustand timeline store. A decoupled Canvas + SVG renderer subscribes to frame diffs for deterministic 60fps playback and reverse stepping.",
      challenges: [
        "Designing a unified generator-based execution protocol across graph, tree, and DP algorithms",
        "Achieving 60fps frame scrubbing without recomputing heavy graph layouts",
        "Building an intuitive touch-and-mouse weighted edge editor",
      ],
    },
    {
      id: "proj-3",
      title: "Campus Sentinel AI",
      codename: "WATCHTOWER",
      description:
        "An edge-ready computer vision security and safety telemetry platform performing real-time crowd density estimation, perimeter anomaly detection, and automated incident alerts across campus feeds.",
      summary:
        "Problem: Manual monitoring of multi-feed campus cameras misses critical anomalies. Solution: Multi-stream YOLOv8 inference pipeline with spatial heatmaps and instant alert routing.",
      tags: ["AI/ML"],
      techStack: ["Python", "YOLOv8", "OpenCV", "FastAPI", "PostgreSQL", "Redis", "Docker"],
      githubUrl: SOCIAL_PROFILE_URLS.github,
      liveUrl: "",
      imageUrl: "",
      features: [
        "Multi-camera RTSP ingestion with TensorRT / ONNX acceleration",
        "Real-time crowd density estimation & congestion thresholds",
        "Zone-based loitering and perimeter anomaly detection",
        "Automated timestamped incident dossier generation",
        "Tactical operations dashboard with historical analytics",
      ],
      architecture:
        "OpenCV frame extractors push sampled tensors into Redis Streams consumed by GPU YOLOv8 workers. Detections trigger async FastAPI WebSocket alerts and persist metadata into PostgreSQL.",
      challenges: [
        "Maintaining sub-80ms per-frame latency across multiple concurrent video streams",
        "Calibrating perspective-aware crowd thresholds to minimize false positives",
        "Containerizing CUDA inference workers for reproducible deployment",
      ],
    },
    {
      id: "proj-4",
      title: "DevMetrics Command",
      codename: "ALFRED",
      description:
        "A unified developer telemetry and competitive programming dashboard aggregating GitHub commits, Codeforces rating deltas, and LeetCode problem velocity into actionable weekly insights.",
      summary:
        "Problem: Engineering progress is fragmented across coding platforms. Solution: Unified GraphQL/REST aggregator with topic mastery radar charts and automated streak analytics.",
      tags: ["Full-Stack", "Algorithms"],
      techStack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "NextAuth", "Recharts"],
      githubUrl: SOCIAL_PROFILE_URLS.github,
      liveUrl: "https://example.com",
      imageUrl: "",
      features: [
        "GitHub contribution velocity & PR cycle-time telemetry",
        "Codeforces & LeetCode tag-wise weakness analyzer",
        "Algorithmic topic mastery radar & custom daily targets",
        "Automated weekly mission readiness digest",
        "GitHub OAuth authentication with encrypted API token vault",
      ],
      architecture:
        "Next.js App Router server actions and scheduled sync workers ingest external platform APIs into normalized PostgreSQL tables via Prisma, cached with stale-while-revalidate policies.",
      challenges: [
        "Normalizing disparate contest ratings and problem difficulty taxonomies",
        "Handling aggressive external API rate limits with exponential backoff queues",
        "Computing accurate timezone-aware coding streaks across platforms",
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
