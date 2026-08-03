export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  techStack: string[];
  categories: Array<"Full Stack" | "AI & Agentic Systems">;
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
  title: "Full-Stack Developer | AI Engineer",
  tagline:
    "Building scalable web applications, AI agents, RAG systems, and automation workflows.",
  summary:
    "Computer Science student specializing in Full-Stack Development and AI Engineering, with hands-on experience building scalable web applications, AI agents, RAG systems, and automation workflows. A proven competitive programmer with a strong foundation in algorithms and system design, seeking a Full-Stack / AI Engineer role.",
  metaDescription:
    "I’m Soman Abbasi (Muhammad Soman Shabbir Abbasi), a Full-Stack Developer & AI Engineer from PUCIT. I build scalable web applications, AI agents, RAG systems, and intelligent workflows with React, Next.js, TypeScript, LangChain, LangGraph, and Groq.",
  profileImageLight: "/profile-light.jpeg",
  profileImageDark: "/profile-dark.jpeg",
  profileImageSeo: "/soman-abbasi-profile.jpeg",
  phone: "+92 348 1822987",
  location: "Lahore, Pakistan",
  email: "contact.somanabbasi@gmail.com",
  secondaryEmail: "contact@somanabbasi.tech",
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
    id: "1",
    title: "WhatsApp Agent — Ava",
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
  {
    name: "Languages",
    skills: ["Python", "C/C++", "C#", "JavaScript", "TypeScript"],
  },
  {
    name: "Frontend",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "Flask", "FastAPI", "REST APIs"],
  },
  {
    name: "AI / ML",
    skills: [
      "LangChain",
      "LangGraph",
      "n8n",
      "OpenAI",
      "Gemini",
      "Groq",
      "Hugging Face",
      "RAG",
      "AI Agents",
      "Prompt Engineering",
      "MCP",
    ],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Convex"],
  },
  {
    name: "Vector & Infra",
    skills: ["FAISS", "ChromaDB", "Pinecone", "Docker"],
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub", "Linux", "Postman"],
  },
  {
    name: "Competitive Programming",
    skills: [
      "ICPC Regionalist",
      "Codeforces Pupil",
      "300+ LeetCode Problems (~Rating 1200)",
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    title: "Full-Stack Developer Intern (AI Integrations)",
    organization: "SKAFS International (Pvt) Ltd",
    duration: "June 2026 - August 2026",
    location: "Lahore, Pakistan",
    points: [
      "Engineered full-stack applications with AI-powered workflows, integrating LLM-based chatbots, RAG pipelines, and multi-agent orchestration systems into production environments",
      "Developed and deployed end-to-end AI agent systems using LangChain and LangGraph, enabling autonomous task execution with memory, tool use, and validation layers",
    ],
    type: "work",
  },
  {
    id: "2",
    title: "Full-Stack Developer",
    organization: "Freelance",
    duration: "2025 - Present",
    location: "Remote",
    points: [
      "Delivered multiple MERN and Next.js client projects, including a full-featured food ordering platform and a healthcare management application with authentication and role-based access",
      "Collaborated on a real-world music streaming application (Tswangi Music App), implementing API integrations and building the frontend interface connected to backend services",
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
      "Focused on core CS fundamentals including data structures, algorithms, and database systems",
    ],
    type: "education",
  },




];




export const achievements: Achievement[] = [
  {
    id: "1",
    title: "LeetCode",
    description: "300+ Problems Solved (~Rating 1200)",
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
    description: "Regionalist",
    icon: "medal",
    url: "https://www.linkedin.com/posts/syed-ahmad-raza-226559335_from-a-last-minute-ac-in-the-qualifiers-activity-7425235882430980097-g2pd?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFYsJ_QBqqXdUJ0xpJqpqJ2F6z-_oo66ahY",
  },
  {
    id: "4",
    title: "Calico — Bronze Medalist (2025)",
    description: "Bronze medal in competitive programming contest",
    icon: "award",
    url: "https://www.linkedin.com/posts/syed-ahmad-raza-226559335_im-extremely-delighted-to-share-the-final-ugcPost-7397233813904355328-3Y3_?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFYsJ_QBqqXdUJ0xpJqpqJ2F6z-_oo66ahY",
  },
];

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];
