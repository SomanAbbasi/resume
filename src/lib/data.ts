export const projectCategories = ["Full Stack", "AI & Agentic Systems", "Mobile Apps", "Desktop & Systems", "LLM Fine-Tuning", "Computer Vision", "Cybersecurity & Privacy"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  techStack: string[];
  categories: ProjectCategory[];
  imageAlt?: string;
  context?: string;
  collaborative?: boolean;
  performance?: {
    source: string;
    metrics: { label: string; value: string }[];
  };
  modelUrl?: string;
  contributionUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  duration: string;
  location?: string;
  points: string[];
  type: "work" | "education";
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: "trophy" | "medal" | "award";
  url?: string;
}

export const personalInfo = {
  name: "Soman Abbasi",
  fullName: "Muhammad Soman Shabbir Abbasi",
  title: "Full-Stack & AI Engineer",
  tagline:
    "I build web, mobile and desktop applications, intelligent AI agents, and locally deployed language models.",
  summary:
    "I’m Soman Abbasi, a Computer Science student at PUCIT and software engineer in Lahore, Pakistan. I build end-to-end applications across the web, mobile and Windows, with a focus on full-stack engineering, applied AI and reliable software architecture. My work spans autonomous agents, retrieval-augmented generation, multilingual LLM fine-tuning, computer vision, digital-footprint security, and privacy-first utilities. I also build search-optimized products, including OSINTScan, with measurable organic discovery. Competitive programming shapes how I approach difficult engineering problems, from algorithms to system design.",
  metaDescription:
    "Soman Abbasi (Muhammad Soman Shabbir Abbasi), full-stack and AI engineer in Lahore, Pakistan. Web, mobile, desktop, AI agents, RAG, local LLMs and computer vision.",
  profileImageLight: "/profile-light.jpeg",
  profileImageDark: "/profile-dark.jpeg",
  profileImageSeo: "/soman-abbasi-profile.jpeg",

  location: "Lahore, Pakistan",
  email: "contact.somanabbasi@gmail.com",
  secondaryEmail: "contact@somanabbasi.tech",
  additionalEmail: "somanabbasi305@gmail.com",
  github: "https://github.com/SomanAbbasi",
  linkedin: "https://www.linkedin.com/in/soman-abbasi-a1820b344/",
  fiverr: "https://www.fiverr.com/users/somanabbasi/portfolio",
  upwork: "https://www.upwork.com/freelancers/~01a6c3f988b638e99a",
  codeforces: "https://codeforces.com/profile/Soman_Abbasi",
  leetcode: "https://leetcode.com/u/SomanAbbasi/",
  resumeUrl: "/Resume_Soman_Abbasi.pdf",
};

export const projects: Project[] = [
  {
    id: "osintscan",
    title: "OSINTScan",
    context: "Live digital-footprint and account-security platform",
    description:
      "Built and deployed a privacy-focused OSINT platform that helps users review their own public digital footprint and identify accounts they may need to secure. A Next.js frontend, asynchronous FastAPI scanner and reviewed platform catalog support live results, possible-match verification and privacy-conscious account reviews. Indexable platform directories, structured metadata and guides complement the scanner with measurable organic search performance.",
    image: "/projects/osintscan.webp",
    imageAlt: "OSINTScan product concept featuring a digital-footprint dashboard with anonymized sample results",
    categories: ["Full Stack", "Cybersecurity & Privacy"],
    techStack: ["Next.js", "TypeScript", "Python", "FastAPI", "HTTPX", "Server-Sent Events", "OSINT", "Technical SEO"],
    performance: {
      source: "Google Search Console · 3-month snapshot, December 2026",
      metrics: [
        { label: "Organic clicks", value: "4.72K" },
        { label: "Search impressions", value: "42.5K" },
        { label: "Average CTR", value: "11.1%" },
        { label: "Average position", value: "17.1" },
      ],
    },
    githubUrl: "https://github.com/SomanAbbasi/OSINTScan",
    liveUrl: "https://www.osintscan.app/",
    featured: true,
  },
  {
    id: "pk-restoqwen3-4b",
    title: "PK-RestoQwen3-4B",
    context: "Qwen Local Hackathon 2026 · Collaborative project",
    collaborative: true,
    description:
      "Co-developed a locally deployed restaurant support assistant for Pakistani businesses, from data preparation to LoRA fine-tuning of Qwen3-4B-Instruct-2507. It answers menu, pricing, delivery and deal queries in English, Urdu, Roman Urdu or mixed languages, recommends meals within a budget, and runs on CPU hardware through quantized llama.cpp inference to reduce recurring cloud API costs.",
    image: "/projects/pk-restoqwen.webp",
    imageAlt: "Concept illustration of a local multilingual restaurant AI assistant on a laptop",
    categories: ["AI & Agentic Systems", "LLM Fine-Tuning"],
    techStack: ["Qwen3-4B", "LoRA", "llama.cpp", "Quantization", "Hugging Face", "Local AI"],
    modelUrl: "https://huggingface.co/AliHaider1/PK-RestoQwen3-4B",
    contributionUrl: "https://lnkd.in/ddhf4C-8",
    featured: true,
  },
  {
    id: "super-download-manager",
    title: "Super Download Manager",
    context: "Open-source Windows desktop application",
    description:
      "A Windows download manager built around a multithreaded C++ engine, eight parallel download segments, and Chrome and Edge integration. Native messaging connects the browser to the desktop, while Python and FFmpeg handle media workflows, with resilient recovery when the native service is unavailable.",
    image: "/projects/super-download-manager.webp",
    imageAlt: "Concept illustration of a desktop download queue and eight parallel transfer segments",
    categories: ["Desktop & Systems"],
    techStack: ["C++17", "Python", "JavaScript", "Native Messaging", "Windows IPC", "FFmpeg"],
    githubUrl: "https://github.com/SomanAbbasi/Super-Download-Manger",
    featured: true,
  },
  {
    id: "vrpipe",
    title: "vrPipe",
    context: "Collaborative agentic cybersecurity project",
    collaborative: true,
    description:
      "An AI-assisted pipeline for verifying vulnerability reports and generating regression tests. LangGraph coordinates evidence retrieval, duplicate screening and sandboxed reproduction against vulnerable and patched targets. Deterministic verdicts, an audit trail and human approval support reviewable GitHub pull requests.",
    image: "/projects/vrpipe.webp",
    imageAlt: "Concept illustration of a cybersecurity report verification and regression testing pipeline",
    categories: ["AI & Agentic Systems", "Full Stack", "Cybersecurity & Privacy"],
    techStack: ["Python", "LangGraph", "RAG", "FastAPI", "PostgreSQL", "Docker", "LangSmith"],
    githubUrl: "https://github.com/Maaz-319/vrPipe",
    featured: true,
  },
  {
    id: "photo-sanitizer",
    title: "PhotoSanitizer",
    context: "Open-source privacy utility",
    description:
      "A privacy-first browser app that inspects and removes sensitive photo metadata without uploading images. Includes EXIF, GPS and provenance inspection, lossless metadata removal, selective editing, batch ZIP exports and before-and-after verification.",
    image: "/projects/photo-sanitizer.webp",
    imageAlt: "Concept illustration of photo metadata inspection and privacy protection",
    categories: ["Full Stack", "Cybersecurity & Privacy"],
    techStack: ["Next.js", "TypeScript", "React", "Web APIs", "EXIF", "Tailwind CSS"],
    githubUrl: "https://github.com/SomanAbbasi/PhotoSanitizer",
    featured: true,
  },
  {
    id: "crop-triage",
    title: "CropTriage",
    context: "Collaborative computer vision and HCI project",
    collaborative: true,
    description:
      "A crop disease triage application that uses a MobileNetV3 classifier covering five crops and 16 output classes. A React Native interface and FastAPI backend guide users through leaf photography, uncertainty-aware predictions, image retry flows and a crop field guide.",
    image: "/projects/crop-triage.webp",
    imageAlt: "Concept illustration of an AI crop health analysis app examining a tomato leaf",
    categories: ["AI & Agentic Systems", "Computer Vision", "Mobile Apps"],
    techStack: ["Python", "PyTorch", "MobileNetV3", "FastAPI", "React Native", "Expo", "TypeScript"],
    githubUrl: "https://github.com/huzayfaSiddique/Crop-Disease-Detection-and-recommandation-engine",
    featured: true,
  },
  {
    id: "bismillah-store",
    title: "Bismillah Medical & Veterinary Store",
    context: "Offline-first Android application",
    description:
      "A mobile business tool for independent pharmacies and medical stores. Tracks medicine batches and expiry alerts, customer credit, supplier payables, daily sales and expenses. Local SQLite storage, scheduled Android notifications, app locking and portable backups enable reliable offline operation.",
    image: "/projects/bismillah-store.webp",
    imageAlt: "Concept illustration of pharmacy mobile dashboards for expiry alerts and ledgers",
    categories: ["Mobile Apps"],
    techStack: ["Flutter", "Dart", "Riverpod", "SQLite", "Drift", "Android"],
    githubUrl: "https://github.com/SomanAbbasi/Bismillah-Medical-and-Veterinary-Store",
    featured: true,
  },
  {
    id: "1",
    title: "WhatsApp Agent: Ava",
    description:
      "WhatsApp AI companion powered by LangGraph and Groq (Llama 3.3 70B) with Meta WhatsApp Cloud API for persona-driven replies. Features short-term SQLite memory, long-term per-user Qdrant memory, and multimodal image generation, understanding, and voice transcription/replies.",
    image: "/projects/whatsappAgent.png",
    imageFit: "cover",
    categories: ["AI & Agentic Systems"],
    techStack: [
      "Python",
      "LangGraph",
      "Groq",
      "WhatsApp Cloud API",
      "Qdrant",
      "FastAPI",
      "SQLite",
    ],
    githubUrl: "https://github.com/SomanAbbasi/Whatsapp-Agent",
    liveUrl:
      "https://www.linkedin.com/posts/soman-abbasi-a1820b344_ai-agenticai-langgraph-activity-7480615308953636864-ctZb?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFYsJ_QBqqXdUJ0xpJqpqJ2F6z-_oo66ahY",
    featured: true,
  },
  {
    id: "2",
    title: "CallingAgent",
    description:
      "Hospital appointment voice dialogue system for a small clinic with safe booking boundaries, live SQLite availability, token assignment, and Asterisk-powered phone-call handling.",
    image: "/projects/callingAgent.png",
    imageFit: "cover",
    categories: ["AI & Agentic Systems"],
    techStack: ["Python", "uv", "SQLite", "Asterisk", "LangGraph", "Groq", "FastAPI"],
    githubUrl: "https://github.com/SomanAbbasi/CallingAgent",
    featured: true,
  },
  {
    id: "3",
    title: "Agentic RAG System Chatbot",
    description:
      "A production-ready multi-agent AI system using LangChain, Groq, RAG, and ReAct architecture with web search, validation loops, and Streamlit UI for self-correcting intelligent responses.",
    image: "/projects/agentic_rag_system.png",
    imageFit: "contain",
    categories: ["AI & Agentic Systems"],
    techStack: ["Python", "LangChain", "LangGraph", "Groq", "Streamlit"],
    githubUrl: "https://github.com/SomanAbbasi/Agentic-RAG-System-Chatbot-",
  },
  {
    id: "4",
    title: "Slack Clone",
    description:
      "Real-time messaging platform with workspace and channel architecture, role-based permissions, live synchronization, and a responsive UI.",
    image: "/projects/slack.png",
    categories: ["Full Stack"],
    techStack: ["Next.js", "TypeScript", "Convex"],
    githubUrl: "https://github.com/SomanAbbasi/Slack-Lite",
  },
  {
    id: "5",
    title: "Fast-Food Restaurant Platform",
    description:
      "Full-stack food ordering application with JWT authentication, dynamic menu management, order tracking, and an admin dashboard for restaurant operations.",
    image: "/projects/quickbites.png",
    categories: ["Full Stack"],
    techStack: ["MongoDB", "Express.js", "React", "Node.js"],
    liveUrl: "https://quickbites-flame.vercel.app/",
  },
  {
    id: "6",
    title: "Hospital Website with SEO Optimisation",
    description:
      "High-performance, SEO-optimised site with structured content and dynamic doctor profile pages.",
    image: "/projects/hospitalwebsite.png",
    imageFit: "contain",
    categories: ["Full Stack"],
    techStack: ["Next.js", "TypeScript"],
    githubUrl: "https://github.com/SomanAbbasi/Ruhan-Medical-Complex-Khanpur-",
    liveUrl: "https://ruhanmedicalcomplex.com/",
  },
  {
    id: "7",
    title: "Code Optimizer",
    description:
      "AI-powered tool that analyzes your code, detects inefficiencies, and returns an optimized version instantly.",
    image: "/projects/codeEnhancer.png",
    imageFit: "contain",
    categories: ["AI & Agentic Systems"],
    techStack: ["Python", "Flask", "NextJs"],
    githubUrl: "https://github.com/SomanAbbasi?tab=repositories",
    liveUrl: "https://codeenhancer.vercel.app/",
  },
];

export const skillCategories: SkillCategory[] = [
  { name: "Languages", skills: ["Python", "C/C++", "C#", "JavaScript", "TypeScript", "PHP", "Dart"] },
  { name: "Web & Frontend", skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { name: "Backend & APIs", skills: ["Node.js", "Express.js", "Django", "Flask", "FastAPI", "REST APIs"] },
  { name: "Mobile & Desktop", skills: ["Flutter", "React Native", "Expo", "Riverpod", "Windows IPC", "Browser Extensions"] },
  { name: "AI Engineering", skills: ["LangChain", "LangGraph", "RAG", "AI Agents", "MCP", "n8n", "Groq", "OpenAI", "Gemini", "Prompt Engineering", "LangSmith"] },
  { name: "Machine Learning & Local LLMs", skills: ["PyTorch", "Computer Vision", "MobileNetV3", "Hugging Face", "Qwen", "LoRA Fine-Tuning", "Model Quantization", "llama.cpp", "Local Inference"] },
  { name: "Databases & Vector Search", skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Convex", "Qdrant", "FAISS", "ChromaDB", "Pinecone"] },
  { name: "Infrastructure & Tools", skills: ["Docker", "Git", "GitHub", "Linux", "Postman", "FFmpeg", "Testing"] },
  { name: "Security, Privacy & Search", skills: ["OSINT", "Digital Footprint Analysis", "Privacy Engineering", "Technical SEO", "Structured Data", "Google Search Console", "HTTPX", "Server-Sent Events"] },
  { name: "Competitive Programming", skills: ["2× ICPC Regionalist", "500+ LeetCode Problems", "Codeforces Pupil", "Data Structures & Algorithms"] },
];

export const experiences: Experience[] = [
  {
    id: "1",
    title: "Full-Stack Developer Intern (AI Integrations)",
    organization: "SKAFS International (Pvt) Ltd",
    duration: "June 2026 – August 2026",
    location: "Lahore, Pakistan",
    points: [
      "Integrated LLM-powered chatbots, RAG pipelines and agent orchestration into full-stack applications for production workflows.",
      "Designed and deployed LangChain and LangGraph agents with contextual memory, tool execution and response validation.",
    ],
    type: "work",
  },
  {
    id: "2",
    title: "Full-Stack Developer",
    organization: "Freelance",
    duration: "2025 – Present",
    location: "Remote",
    points: [
      "Delivered MERN and Next.js client projects, including food ordering and healthcare applications with authentication and role-based access.",
      "Contributed to the Tswangi music streaming app, integrating backend APIs and developing its frontend experience.",
    ],
    type: "work",
  },
  {
    id: "3",
    title: "Bachelor of Science in Computer Science",
    organization: "PUCIT, University of the Punjab",
    duration: "Expected 2028",
    location: "Lahore, Pakistan",
    points: [
      "Coursework in data structures, algorithms, databases and software engineering.",
      "Applied computer science through practical AI, systems programming and application development projects.",
      "Competitive programming: 2× ICPC regionalist and 500+ LeetCode problems solved.",
    ],
    type: "education",
  },
];




export const achievements: Achievement[] = [
  {
    id: "1",
    title: "LeetCode",
    description: "500+ Problems Solved",
    icon: "trophy",
    url: "https://leetcode.com/u/SomanAbbasi/",
  },
  {
    id: "2",
    title: "Codeforces",
    description: "Pupil",
    icon: "medal",
    url: "https://codeforces.com/profile/Soman_Abbasi",
  },
  {
    id: "3",
    title: "ICPC Regional Contest",
    description: "2× ICPC Regionalist",
    icon: "medal",
    url: "https://www.linkedin.com/posts/syed-ahmad-raza-226559335_from-a-last-minute-ac-in-the-qualifiers-activity-7425235882430980097-g2pd?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFYsJ_QBqqXdUJ0xpJqpqJ2F6z-_oo66ahY",
  },
  {
    id: "4",
    title: "Calico Bronze Medalist (2025)",
    description: "Bronze medal in competitive programming contest",
    icon: "award",
    url: "https://www.linkedin.com/posts/syed-ahmad-raza-226559335_im-extremely-delighted-to-share-the-final-ugcPost-7397233813904355328-3Y3_?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFYsJ_QBqqXdUJ0xpJqpqJ2F6z-_oo66ahY",
  },
];

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },

];
