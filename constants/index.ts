export const SITE_CONFIG = {
    name: "Pranav Arun",
    title: "Pranav Arun | Full-Stack & Cloud Developer Portfolio",
    description:
        "Full-stack developer and engineering student in Bengaluru building scalable web applications, distributed systems, AI/ML pipelines, and cloud solutions with Next.js, React, Node.js, Go, and Python.",
    url: "https://toxicbishop.github.io/Portfolio-1",
    email: "pranavarun19@gmail.com",
    location: "Bengaluru, Karnataka, India",
    ogImage: "/og-image.png",
    resumePath: "/resume.pdf",
    keywords: [
        "Pranav Arun",
        "Portfolio",
        "Full-Stack Developer",
        "Software Engineer",
        "Cloud Developer",
        "AI/ML",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "Go",
        "Three.js",
        "Bengaluru",
        "KSSEM",
    ],
};

export interface SocialLink {
    name: string;
    href: string;
    handle: string;
    iconKey:
        | "github"
        | "linkedin"
        | "gitlab"
        | "twitter"
        | "instagram"
        | "discord"
        | "email";
}

export const Socials: SocialLink[] = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/pranav-arun/",
        handle: "in/pranav-arun",
        iconKey: "linkedin",
    },
    {
        name: "GitHub",
        href: "https://github.com/toxicbishop",
        handle: "@toxicbishop",
        iconKey: "github",
    },
    {
        name: "GitLab",
        href: "https://gitlab.com/toxicbishop",
        handle: "@toxicbishop",
        iconKey: "gitlab",
    },
    {
        name: "X (Twitter)",
        href: "https://x.com/Pranav63076884",
        handle: "@Pranav63076884",
        iconKey: "twitter",
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/toxicbishop_",
        handle: "@toxicbishop_",
        iconKey: "instagram",
    },
    {
        name: "Discord",
        href: "https://discord.com/users/701732138269016064",
        handle: "Discord",
        iconKey: "discord",
    },
];

export interface SkillItem {
    skill_name: string;
    Image?: string;
    iconKey?:
        | "python"
        | "c"
        | "cpp"
        | "dart"
        | "nodejs"
        | "postgresql"
        | "redis"
        | "firebase"
        | "prisma"
        | "aws"
        | "lambda"
        | "nginx"
        | "linux"
        | "pytorch"
        | "tensorflow"
        | "flutter"
        | "reactnative"
        | "ionic"
        | "chromadb"
        | "gemini";
    color?: string;
    width: number;
    height: number;
}

export const Frontend_skill: SkillItem[] = [
    {
        skill_name: "HTML 5",
        Image: "/lang&frameworks/html.png",
        width: 50,
        height: 50,
    },
    {
        skill_name: "CSS 3",
        Image: "/lang&frameworks/css.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "JavaScript",
        Image: "/lang&frameworks/js.png",
        width: 48,
        height: 48,
    },
    {
        skill_name: "TypeScript",
        Image: "/lang&frameworks/ts.png",
        width: 48,
        height: 48,
    },
    {
        skill_name: "React",
        Image: "/lang&frameworks/react.png",
        width: 52,
        height: 52,
    },
    {
        skill_name: "Next.js 15",
        Image: "/lang&frameworks/next.png",
        width: 52,
        height: 52,
    },
    {
        skill_name: "Tailwind CSS",
        Image: "/lang&frameworks/tailwind.png",
        width: 52,
        height: 52,
    },
    {
        skill_name: "Three.js",
        Image: "/lang&frameworks/Three.js.svg",
        width: 52,
        height: 52,
    },
];

export const Backend_skill: SkillItem[] = [
    {
        skill_name: "Node.js",
        iconKey: "nodejs",
        color: "#68A063",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Express.js",
        Image: "/lang&frameworks/Express.svg",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Flask",
        Image: "/lang&frameworks/flask.jpeg",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Go",
        Image: "/lang&frameworks/golang.svg",
        width: 44,
        height: 44,
    },
    {
        skill_name: "SQLAlchemy",
        Image: "/lang&frameworks/SQLAlchemy.svg",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Prisma",
        iconKey: "prisma",
        color: "#E2E8F0",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Nginx",
        iconKey: "nginx",
        color: "#009639",
        width: 42,
        height: 42,
    },
];

export const Language_skill: SkillItem[] = [
    {
        skill_name: "Python",
        iconKey: "python",
        color: "#3776AB",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Java",
        Image: "/lang&frameworks/Java.svg",
        width: 44,
        height: 44,
    },
    {
        skill_name: "JavaScript",
        Image: "/lang&frameworks/js.png",
        width: 44,
        height: 44,
    },
    {
        skill_name: "TypeScript",
        Image: "/lang&frameworks/ts.png",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Go",
        Image: "/lang&frameworks/golang.svg",
        width: 44,
        height: 44,
    },
    {
        skill_name: "C",
        iconKey: "c",
        color: "#A8B9CC",
        width: 42,
        height: 42,
    },
    {
        skill_name: "C++",
        iconKey: "cpp",
        color: "#00599C",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Dart",
        iconKey: "dart",
        color: "#0175C2",
        width: 42,
        height: 42,
    },
];

export const Database_skill: SkillItem[] = [
    {
        skill_name: "MySQL",
        Image: "/lang&frameworks/mysql.png",
        width: 46,
        height: 46,
    },
    {
        skill_name: "PostgreSQL",
        iconKey: "postgresql",
        color: "#4169E1",
        width: 44,
        height: 44,
    },
    {
        skill_name: "MongoDB",
        Image: "/lang&frameworks/MongoDB.svg",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Redis",
        iconKey: "redis",
        color: "#DC382D",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Supabase",
        Image: "/lang&frameworks/supabase.svg",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Firebase",
        iconKey: "firebase",
        color: "#FFCA28",
        width: 42,
        height: 42,
    },
];

export const DevTools: SkillItem[] = [
    {
        skill_name: "Git",
        Image: "/lang&frameworks/git.svg",
        width: 46,
        height: 46,
    },
    {
        skill_name: "GitHub",
        Image: "/lang&frameworks/gitwhite.png",
        width: 46,
        height: 46,
    },
    {
        skill_name: "Docker",
        Image: "/lang&frameworks/docker.svg",
        width: 46,
        height: 46,
    },
    {
        skill_name: "AWS",
        iconKey: "aws",
        color: "#FF9900",
        width: 46,
        height: 46,
    },
    {
        skill_name: "AWS Lambda",
        iconKey: "lambda",
        color: "#FF9900",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Vercel",
        Image: "/lang&frameworks/vercel.svg",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Linux",
        iconKey: "linux",
        color: "#FCC624",
        width: 44,
        height: 44,
    },
    {
        skill_name: "VS Code",
        Image: "/lang&frameworks/vs.svg",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Vite",
        Image: "/lang&frameworks/Vite.js.svg",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Postman",
        Image: "/lang&frameworks/postman.svg",
        width: 44,
        height: 44,
    },
];

export const libraries: SkillItem[] = [
    {
        skill_name: "PyTorch",
        iconKey: "pytorch",
        color: "#EE4C2C",
        width: 44,
        height: 44,
    },
    {
        skill_name: "TensorFlow",
        iconKey: "tensorflow",
        color: "#FF6F00",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Jupyter",
        Image: "/lang&frameworks/jupyter.svg",
        width: 46,
        height: 46,
    },
    {
        skill_name: "Chroma DB",
        iconKey: "chromadb",
        color: "#a78bfa",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Gemini AI",
        iconKey: "gemini",
        color: "#60a5fa",
        width: 42,
        height: 42,
    },
    {
        skill_name: "Flutter",
        iconKey: "flutter",
        color: "#02569B",
        width: 42,
        height: 42,
    },
    {
        skill_name: "React Native",
        iconKey: "reactnative",
        color: "#61DAFB",
        width: 44,
        height: 44,
    },
    {
        skill_name: "Ionic",
        iconKey: "ionic",
        color: "#3880FF",
        width: 42,
        height: 42,
    },
];

export interface Collaborator {
    name: string;
    url: string;
}

export type ProjectCategory =
    | "All"
    | "Full-Stack"
    | "AI / ML"
    | "Systems"
    | "Mobile"
    | "Data & Games";

export interface ProjectItem {
    id: string;
    title: string;
    description: string;
    category: Exclude<ProjectCategory, "All">;
    src?: string;
    github?: string;
    live?: string;
    tech: string[];
    collaborators?: Collaborator[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
    "All",
    "Full-Stack",
    "AI / ML",
    "Systems",
    "Mobile",
    "Data & Games",
];

export const PROJECTS: ProjectItem[] = [
    {
        id: "portfolio-1",
        title: "Portfolio Website",
        description:
            "A high-performance space-themed portfolio built with Next.js 15, TypeScript, Framer Motion, Three.js, and Tailwind CSS, featuring 3D starfields and smooth navigation.",
        category: "Full-Stack",
        src: "/projects/homepage.png",
        github: "https://github.com/toxicbishop/Portfolio-1",
        live: "https://toxicbishop.github.io/Portfolio-1/",
        tech: ["Next.js 15", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"],
    },
    {
        id: "dsa-study-hub",
        title: "DSA Study Hub",
        description:
            "An interactive educational platform to master Data Structures & Algorithms — featuring browser-based algorithm simulations, a C source code viewer, and interactive playgrounds.",
        category: "Full-Stack",
        src: "/projects/DSA-Website-Photo.png",
        github: "https://github.com/toxicbishop/DSA-Study-Hub",
        live: "https://dsa-study-hub.vercel.app/",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    },
    {
        id: "vayudrishti",
        title: "VayuDrishti",
        description:
            "Satellite-derived Surface AQI estimation and TROPOMI HCHO hotspot detection & attribution over India using INSAT-3D, Sentinel-5P, ERA5, and ML. Built for ISRO Bharatiya Antariksh Hackathon 2026.",
        category: "AI / ML",
        github: "https://github.com/toxicbishop/VayuDrishti",
        live: "https://vayu-drishti-one.vercel.app",
        tech: ["Next.js", "TypeScript", "Python", "deck.gl", "Earth Engine", "ML"],
    },
    {
        id: "brain-tumor-ml",
        title: "Brain Tumor Prediction ML",
        description:
            "Brain Tumor MRI classification platform powered by Ensemble CNNs with Grad-CAM heatmaps, multi-class ROC evaluation, and historical scan comparisons using Gemini 1.5 Flash.",
        category: "AI / ML",
        github: "https://github.com/toxicbishop/Brain-Tumor-Prediction-ML",
        live: "https://brain-tumor-prediction-ml.streamlit.app",
        tech: ["Python", "TensorFlow", "Keras", "Grad-CAM", "Gemini AI"],
    },
    {
        id: "nanogpt",
        title: "nanoGPT",
        description:
            "A CPU-friendly character-level GPT from scratch in PyTorch featuring modern architecture (RoPE, RMSNorm, GQA) and a modular RAG pipeline with Chroma DB.",
        category: "AI / ML",
        src: "/projects/nanoGPT-interface.png",
        github: "https://github.com/toxicbishop/nanoGPT",
        live: "https://nanogpt.streamlit.app",
        tech: ["PyTorch", "Python", "Chroma DB", "RAG"],
    },
    {
        id: "chain-of-thought",
        title: "Chain of Thought",
        description:
            "A pure Go Chain-of-Thought reasoning backend featuring a custom, zero-dependency transformer model. Streams real-time reasoning traces via SSE with Kafka, Redis, and Firebase.",
        category: "AI / ML",
        src: "/projects/Dashboard-Chain-of-Thought.png",
        github: "https://github.com/toxicbishop/Chain-of-Thought",
        tech: ["Go", "Kafka", "Redis", "Firebase", "SSE"],
    },
    {
        id: "neotic",
        title: "Neotic",
        description:
            "Enterprise-grade AI reasoning platform that visualizes Chain-of-Thought (CoT) processes as dynamic Directed Acyclic Graphs (DAG). Built during the 24-hour HIRE-4-THON 2026 hackathon.",
        category: "AI / ML",
        github: "https://github.com/memer0/Neotic",
        tech: ["AI Reasoning", "Chain-of-Thought", "DAG", "Next.js"],
        collaborators: [
            { name: "Aryan", url: "https://github.com/memer0" },
            { name: "G Pavan Kumar", url: "https://github.com/abhintr2006" },
        ],
    },
    {
        id: "finance-policy-rag",
        title: "Finance Policy RAG Agent",
        description:
            "A Retrieval-Augmented Generation (RAG) powered dashboard for querying and interacting with complex finance policy documents efficiently.",
        category: "AI / ML",
        src: "/projects/chat-bot.png",
        github: "https://github.com/toxicbishop/finance-policy-rag-agent",
        live: "https://finance-rag-dashboard.streamlit.app",
        tech: ["Python", "RAG", "Streamlit", "LLM"],
    },
    {
        id: "ipl-prediction",
        title: "IPL Winner Prediction",
        description:
            "ML pipeline predicting IPL tournament winner and match-by-match outcomes from Cricsheet ball-by-ball data. Ensembles Random Forest, XGBoost, LightGBM & Neural Nets with a React dashboard.",
        category: "AI / ML",
        src: "/projects/IPL-Dashboard.png",
        github: "https://github.com/toxicbishop/IPL-Winner-Prediction",
        tech: ["Python", "XGBoost", "LightGBM", "React", "Scikit-learn"],
    },
    {
        id: "kssem-erp",
        title: "KSSEM College ERP System",
        description:
            "A modern, AI-powered College ERP system built with Next.js and Firebase. Features role-based dashboards (Student, Faculty, Admin), Genkit AI attendance analytics, grades, and fee management.",
        category: "Full-Stack",
        src: "/projects/kssem-Clg-ERP-Dashboard.png",
        github: "https://github.com/toxicbishop/KSSEM-College-ERP-System",
        tech: ["Next.js", "TypeScript", "Firebase", "Genkit AI"],
    },
    {
        id: "codeclash-leaderboard",
        title: "CodeClash Leaderboard",
        description:
            "A centralized platform for managing multi-lab coding competitions, featuring live HackerRank API leaderboard syncing, automated validation, unified ranking, and Top K selection.",
        category: "Full-Stack",
        github: "https://github.com/toxicbishop/CodeClash-LeaderBoard",
        live: "https://code-clash-leaderboard.vercel.app",
        tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "HackerRank API"],
        collaborators: [
            { name: "Syed", url: "https://github.com/Mohammed0572" },
            { name: "Rithika", url: "https://github.com/Rithika-git-netizen" },
            { name: "Apeksh", url: "https://github.com/apekshshekar" },
        ],
    },
    {
        id: "trade-lab",
        title: "Trade Lab",
        description:
            "A real-time virtual stock market simulator and analysis platform for students, built with Next.js, Prisma, Firebase, and Gemini AI at Electrohack 3.0 National Level Hackathon.",
        category: "Full-Stack",
        github: "https://github.com/toxicbishop/TradeLab",
        tech: ["Next.js", "Prisma", "Firebase", "Gemini AI", "TypeScript"],
        collaborators: [
            { name: "Mithil", url: "https://github.com/mit0506" },
            { name: "Supreeth", url: "https://github.com/supr1795" },
        ],
    },
    {
        id: "voting-system",
        title: "Multi-Modal Blockchain Voting System",
        description:
            "A tamper-proof election platform integrating biometric facial recognition with decentralized Ethereum ledgers.",
        category: "Systems",
        src: "/projects/voting-system.png",
        github: "https://github.com/Mohammed0572/Multimodel-Voting-System",
        tech: ["Ethereum", "Blockchain", "Biometrics", "React", "Node.js"],
        collaborators: [
            { name: "Syed", url: "https://github.com/Mohammed0572" },
            { name: "Rohith", url: "https://github.com/Rohithgaloth" },
            { name: "Supreeth", url: "https://github.com/supr1795" },
        ],
    },
    {
        id: "cryptvault",
        title: "CryptVault",
        description:
            "Secure AES-256 file encryption with blockchain-based audit logging for tamper-resistant compliance tracking and forensic verification. Built with zero dependencies and P2P multi-user capabilities.",
        category: "Systems",
        src: "/projects/CRYPTVAULT.png",
        github: "https://github.com/toxicbishop/Crypt-Vault",
        tech: ["C", "C++", "x64 Assembly", "AES-256", "Blockchain"],
        collaborators: [
            { name: "Syed", url: "https://github.com/Mohammed0572" },
            { name: "Rohith", url: "https://github.com/Rohithgaloth" },
            { name: "Supreeth", url: "https://github.com/supr1795" },
        ],
    },
    {
        id: "bengaluru-cost-explorer",
        title: "Bengaluru Cost Explorer",
        description:
            "An interactive React and Node.js explorer for analyzing and visualizing the cost of living and real estate trends across Bengaluru, featuring neighborhood filters and lifestyle calculators.",
        category: "Full-Stack",
        src: "/projects/costoflivingbenagluru.png",
        github: "https://github.com/Mohammed0572/bengaluru-cost-explorer",
        live: "https://mohammed0572.github.io/bengaluru-cost-explorer/",
        tech: ["React", "Node.js", "Tailwind CSS", "Data Analysis"],
        collaborators: [
            { name: "Syed", url: "https://github.com/Mohammed0572" },
            { name: "Rohith", url: "https://github.com/Rohithgaloth" },
            { name: "Supreeth", url: "https://github.com/supr1795" },
        ],
    },
    {
        id: "vital-health-app",
        title: "Vital Health App",
        description:
            "A multi-platform health tracker with a minimalist aesthetic. Monitor daily vitals (weight, blood pressure, heart rate) with offline-first persistence and seamless cloud synchronization.",
        category: "Mobile",
        github: "https://github.com/toxicbishop/VITAL-Health-App-Flutter",
        tech: ["Flutter", "Dart", "Google Apps Script"],
    },
    {
        id: "student-marks-management",
        title: "Student Marks Management",
        description:
            "A desktop application for managing student academic records and marks with a normalized relational schema and remote MySQL database integration.",
        category: "Systems",
        src: "/projects/SMS-Pro.png",
        github: "https://github.com/toxicbishop/Student-Marks-Management",
        tech: ["Java", "Swing", "MySQL", "JDBC", "Python"],
    },
    {
        id: "weather-ascii",
        title: "Weather ASCII",
        description:
            "A terminal-based weather application rendering immersive ASCII animations of current weather conditions using real-time data from Open-Meteo.",
        category: "Systems",
        src: "/projects/weather-cli-gif.gif",
        github: "https://github.com/toxicbishop/Weather-ascii",
        tech: ["CLI", "ASCII Art", "Open-Meteo API"],
    },
    {
        id: "slot-machine",
        title: "Slot Machine",
        description:
            "A logic-based slot machine game in Python featuring randomized probability, betting mechanics, save/load persistence, auto-spin, transaction history, and daily rewards.",
        category: "Data & Games",
        src: "/projects/Slotmachine.png",
        github: "https://github.com/toxicbishop/Slot_machine_version_3",
        tech: ["Python", "Probability", "CLI"],
    },
    {
        id: "music-player-python",
        title: "Music Player With Python",
        description:
            "A versatile desktop music player built with Python supporting major audio formats, core playback controls, and local playlist management.",
        category: "Data & Games",
        src: "/projects/Music-Player-Photo.png",
        github: "https://github.com/toxicbishop/Music-with-python",
        tech: ["Python", "Desktop GUI", "Audio"],
    },
    {
        id: "pokeapi-data-fetcher",
        title: "Poke Fetch (PokéAPI)",
        description:
            "A dual-interface Python application connecting to the PokéAPI to fetch and display Pokémon stats, types, and abilities with a customtkinter GUI and fast CLI.",
        category: "Data & Games",
        src: "/projects/pokemon.png",
        github: "https://github.com/toxicbishop/Poke-Fetch",
        tech: ["Python", "REST API", "customtkinter", "CLI"],
    },
];

export interface ExperienceItem {
    id: string;
    role: string;
    organization: string;
    organizationUrl?: string;
    period: string;
    location: string;
    badge: string;
    summary: string;
    highlights: { label: string; text: string }[];
    skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
    {
        id: "cognifyz",
        role: "Software Development Intern",
        organization: "Cognifyz Technologies",
        organizationUrl: "https://www.linkedin.com/company/cognifyz-techonologies",
        period: "Mar 2026 - May 2026",
        location: "Bengaluru, Karnataka, India",
        badge: "Internship",
        summary:
            "Gained hands-on experience across multiple domains of software engineering.",
        highlights: [
            {
                label: "Software Development",
                text: "Built and maintained production-grade applications",
            },
            {
                label: "Machine Learning",
                text: "Worked on ML models and data-driven solutions",
            },
            {
                label: "Android Development",
                text: "Developed mobile applications for the Android platform",
            },
        ],
        skills: ["JavaScript", "TypeScript", "Node.js", "Python", "Android"],
    },
    {
        id: "nss",
        role: "NSS Volunteer (3 Years)",
        organization: "National Service Scheme (VTU)",
        period: "2023 - 2026",
        location: "Bengaluru, Karnataka, India",
        badge: "Community & Leadership",
        summary:
            "Committed three years of volunteer service under VTU focused on social impact and youth leadership.",
        highlights: [
            {
                label: "Community Development",
                text: "Participated in and organized local community outreach initiatives",
            },
            {
                label: "Digital Literacy",
                text: "Supported awareness drives and technology literacy programs",
            },
            {
                label: "Leadership",
                text: "Collaborated with peers across social awareness campaigns and team events",
            },
        ],
        skills: ["Leadership", "Community Outreach", "Teamwork"],
    },
];

export interface EducationItem {
    id: string;
    degree: string;
    institution: string;
    period: string;
    location: string;
    highlights: string[];
}

export const EDUCATION: EducationItem[] = [
    {
        id: "kssem",
        degree: "B.E. in Computer Science and Business Systems",
        institution: "K. S. School of Engineering & Management (KSSEM)",
        period: "2023 - 2027",
        location: "Bengaluru, Karnataka, India",
        highlights: [
            "Maintaining a 9.03 CGPA while building a strong foundation in CS and business management principles.",
            "Focusing on algorithmic efficiency, distributed cloud systems, database management, and data pipelines.",
            "Actively participating in national-level hackathons, technical workshops, and coding competitions.",
        ],
    },
    {
        id: "st-claret",
        degree: "Pre-University (PCME)",
        institution: "St. Claret PU College",
        period: "2021 - 2023",
        location: "Bengaluru, Karnataka, India",
        highlights: [
            "Studied Physics, Chemistry, Mathematics, and Electronics (PCME).",
            "Learned fundamentals of Arduino and embedded electronics.",
            "Built a working voice-controlled robot responding to sound commands.",
        ],
    },
];

export interface SpokenLanguage {
    name: string;
    level: number; // out of 3
    label: string;
}

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
    { name: "Kannada", level: 3, label: "Native / Fluent" },
    { name: "Telugu", level: 3, label: "Native / Fluent" },
    { name: "English", level: 2, label: "Professional" },
    { name: "Hindi", level: 2, label: "Conversational" },
];

export interface HackathonItem {
    id: string;
    title: string;
    organizer: string;
    date: string;
    badge: string;
    description: string;
    projectName: string;
    projectUrl: string;
    projectSummary: string;
    team?: Collaborator[];
}

export const HACKATHONS: HackathonItem[] = [
    {
        id: "isro-bah-2026",
        title: "ISRO Bharatiya Antariksh Hackathon 2026",
        organizer:
            "Indian Space Research Organisation (ISRO) — NRSC, Hyderabad, Telangana",
        date: "2026",
        badge: "ISRO Hackathon",
        description:
            "Hosted at the National Remote Sensing Centre (NRSC), ISRO's nodal centre for satellite data acquisition and earth observation.",
        projectName: "VayuDrishti",
        projectUrl: "https://github.com/toxicbishop/VayuDrishti",
        projectSummary:
            "Satellite-derived Surface AQI estimation and TROPOMI HCHO hotspot detection & attribution over India using INSAT-3D, Sentinel-5P, ERA5, and ML.",
    },
    {
        id: "hire-4-thon-2026",
        title: "HIRE-4-THON (2026) National Level 24-Hour Hackathon",
        organizer:
            "K. S. School of Engineering & Management (KSSEM), Bengaluru",
        date: "Mar 26–27, 2026",
        badge: "24-Hour Hackathon",
        description:
            "Organised by Dept. of AI & DS (in association with CSE, CS&BS, ECE) in collaboration with Dyashin & DSEdify.",
        projectName: "Neotic",
        projectUrl: "https://github.com/memer0/Neotic",
        projectSummary:
            "Enterprise-grade AI reasoning platform that visualizes internal Chain-of-Thought steps as a dynamic Directed Acyclic Graph (DAG).",
        team: [
            { name: "Aryan", url: "https://github.com/memer0" },
            { name: "G Pavan Kumar", url: "https://github.com/abhintr2006" },
        ],
    },
    {
        id: "electrohack-3",
        title: "Electrohack 3.0 National Level Hackathon",
        organizer: "K. S. Institute of Technology (KSIT), Bengaluru",
        date: "Mar 14, 2026",
        badge: "National Hackathon",
        description: "National-level hardware and software hackathon.",
        projectName: "Trade Lab",
        projectUrl: "https://github.com/toxicbishop/TradeLab",
        projectSummary:
            "Real-time virtual stock market simulator and analysis platform for students, built with Next.js, Prisma, Firebase, and Gemini AI.",
        team: [
            { name: "Mithil", url: "https://github.com/mit0506" },
            { name: "Supreeth", url: "https://github.com/supr1795" },
        ],
    },
];

export interface CertificationItem {
    id: string;
    title: string;
    issuer: string;
    tag: string;
    accent: "purple" | "cyan";
}

export const CERTIFICATIONS: CertificationItem[] = [
    {
        id: "aws-ai-practitioner",
        title: "AWS Certified AI Practitioner",
        issuer: "Amazon Web Services",
        tag: "AWS Cloud",
        accent: "purple",
    },
    {
        id: "aws-cloud-practitioner",
        title: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        tag: "AWS Cloud",
        accent: "cyan",
    },
    {
        id: "aws-educate-networking",
        title: "AWS Educate – Getting Started with Networking",
        issuer: "Amazon Web Services",
        tag: "AWS Cloud",
        accent: "cyan",
    },
    {
        id: "aws-educate-serverless",
        title: "AWS Educate – Serverless Computing",
        issuer: "Amazon Web Services",
        tag: "AWS Cloud",
        accent: "purple",
    },
];
