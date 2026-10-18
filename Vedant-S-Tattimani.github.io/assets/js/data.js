// Source of truth for portfolio content.
// Profile: Vedant S. Tattimani

export const links = {
  github: "https://github.com/Vedant-S-Tattimani",
  linkedin: null,
  email: "25u1041@students.git.edu", // college
  email2: "vedantst6@gmail.com", // personal
  phone: "+91 6363380199",
  resume: "Resume.pdf",
};

export const experience = [
  {
    role: "B.Tech Student, Computer Science & Engineering",
    org: "KLS Gogate Institute of Technology, Belagavi",
    when: "2025 – 2029",
    where: "Belagavi, Karnataka, India",
    isJob: false,
    bullets: [
      "Pursuing B.Tech in Computer Science and Engineering (expected graduation 2029) with strong academic standing: Semester 1 CGPA 8.53/10, Semester 2 SGPA 8.76/10.",
      "Developing foundational engineering depth across data structures, algorithms, and practical software engineering in C, C++, Python, and Java.",
      "Earlier education: Sri Chaitanya, Bangalore (Classes 11–12, CBSE); Sharada Residential School, Kunjibettu (Classes 6–10, ICSE, Class 10: 91%).",
    ],
    tags: ["C", "C++", "Python", "Java", "Computer Science"],
  },
  {
    role: "Hackathon Participant & Builder",
    org: "Smart India Hackathon 2026 · HackHive · AGRIVISION 2.0 · Syntax",
    when: "2025 – 2026",
    where: "India",
    isJob: false,
    bullets: [
      "Smart India Hackathon 2026: Contributed to NORMVAULT (Problem Statement 26108), an AI-driven Indian Standards procurement intelligence platform.",
      "Active participant in competitive hackathons including HackHive-2K26, AGRIVISION 2.0 (AI-assisted crop and soil advisory), and Syntax.",
      "Collaborated on fast-paced, usable software prototypes with emphasis on end-to-end functionality, data traceability, and clean web interfaces.",
    ],
    tags: ["Python", "AI/ML", "Hackathons", "Procurement Intelligence"],
  },
  {
    role: "Certified Associate",
    org: "Oracle Cloud Infrastructure - AI Foundations Associate",
    when: "2025 – 2026",
    where: "Certification",
    isJob: false,
    bullets: [
      "Earned official Oracle Cloud Infrastructure (OCI) AI Foundations Associate certification.",
      "Demonstrated foundational knowledge of artificial intelligence, machine learning architectures, and cloud-native AI services.",
    ],
    tags: ["Oracle Cloud", "AI Certification", "Machine Learning"],
  },
];

// Professional jobs derived from experience entries with isJob === true.
// For a current undergraduate student with academic, hackathon, and certification entries, this evaluates to 0.
export const jobs = experience.filter((e) => Boolean(e.isJob));
export const jobCount = jobs.length;

// status: deployed | released | private | earlier
// "earlier" = course and earlier projects. They always come after the current ones.
export const projects = [
  {
    id: "orca",
    name: "ORCA",
    year: 2026,
    icon: "stack",
    status: "released",
    blurb: "Marine intelligence platform combining environmental data with geospatial visualization.",
    tags: ["Python", "Collaborative Agents", "Geospatial Visualization", "Environmental Data"],
    live: null,
    repo: "https://github.com/Vedant-S-Tattimani/orca",
    detail: [
      "Marine intelligence platform for fishermen and coastal authorities, combining environmental data with geospatial visualization.",
      "Includes viewport-based environmental grids and layers for wind, weather, rainfall, waves, clouds, SST/PFZ (Sea Surface Temperature / Potential Fishing Zones), and ocean conditions.",
      "Features explicit handling of simulated data whenever official or real-time observation sources are unavailable.",
    ],
  },
  {
    id: "normvault",
    name: "NORMVAULT",
    year: 2026,
    icon: "book",
    status: "released",
    blurb: "AI-powered Indian Standards procurement intelligence platform associated with SIH 2026.",
    tags: ["Python", "AI/ML", "Procurement Intelligence", "SIH 2026", "Indian Standards"],
    live: null,
    repo: null,
    detail: [
      "Developed for Smart India Hackathon 2026, Problem Statement 26108.",
      "An evidence-driven platform for document parsing, requirement extraction, hybrid standards retrieval, applicability analysis, gap/risk detection, provenance tracking, and audit-ready decision packages.",
    ],
  },
  {
    id: "movie-booking",
    name: "Movie Booking Platform",
    year: 2025,
    icon: "cart",
    status: "released",
    blurb: "A BookMyShow-inspired web application featuring movie discovery, showtimes, and ticket booking.",
    tags: ["JavaScript", "HTML/CSS", "External APIs", "Authentication", "Figma"],
    live: null,
    repo: "https://github.com/TahaGIT1/movie-booking-platform",
    detail: [
      "Contributed to a BookMyShow-inspired movie and show booking web platform (repository: TahaGIT1/movie-booking-platform).",
      "Implemented the manual city and location selection system to customize theater and screening availability.",
      "Built user login and authentication workflows for secure session management.",
      "Integrated external APIs for real-time movie, theater, and show discovery.",
      "Engineered the end-to-end ticket booking workflow from screening selection to seat reservations.",
      "Delivered responsive frontend implementation translated directly from Figma UI designs and resolved complex scroll-related interface fixes.",
    ],
  },
  {
    id: "keycheck",
    name: "KeyCheck",
    year: 2025,
    icon: "joystick",
    status: "deployed",
    blurb: "Browser-based keyboard testing & diagnostics platform with physical-key verification, typing metrics, and ghosting tests.",
    tags: ["JavaScript", "HTML/CSS", "Web Utility", "Input Testing", "Local Storage"],
    live: "https://www.keyboardtester1.com",
    repo: null,
    related: "screen-tester",
    detail: [
      "Built and deployed a browser-based keyboard diagnostics platform featuring physical-key testing, typing metrics, and ghosting/N-key rollover tests.",
      "Features keyboard comparison, key event inspection, multilingual support, and local-first storage.",
    ],
  },
  {
    id: "screen-tester",
    name: "Screen Tester",
    year: 2025,
    icon: "gem",
    status: "deployed",
    blurb: "Browser-based display and monitor testing platform for diagnostics and inspection workflows.",
    tags: ["JavaScript", "HTML/CSS", "Display Diagnostics", "Web Utility"],
    live: "https://www.screen-tester.com",
    repo: null,
    related: "keycheck",
    detail: [
      "Built and deployed a browser-based screen/monitor testing platform for display diagnostics and inspection workflows.",
      "Provides interactive diagnostic routines for dead pixel detection, color purity, backlight bleed inspection, and contrast gradients.",
    ],
  },
  {
    id: "skin-lesion-triage",
    name: "Medical Skin Lesion Triage Platform",
    year: 2025,
    icon: "magnifier",
    status: "released",
    blurb: "Dermatological image classification and triage platform utilizing HAM10000 and EfficientNet-B0.",
    tags: ["Python", "Computer Vision", "HAM10000", "EfficientNet", "Medical AI"],
    live: null,
    repo: null,
    detail: [
      "Medical skin lesion triage platform trained on the HAM10000 dataset using an EfficientNet-B0 backbone.",
      "Features lesion segmentation, Grad-CAM visual interpretability, model calibration, and out-of-distribution (OOD) anomaly detection.",
    ],
  },
  {
    id: "intellifusion",
    name: "IntelliFusion",
    year: 2025,
    icon: "hex",
    status: "released",
    blurb: "Secure AI chatbot prototype featuring RAG, RBAC, and safety guardrails.",
    tags: ["Python", "RAG", "RBAC", "AI Guardrails", "System Security"],
    live: null,
    repo: null,
    detail: [
      "A secure AI chatbot prototype integrating retrieval-augmented generation (RAG) with role-based access control (RBAC) and safety guardrails.",
      "Enforces permission-aware context retrieval to prevent unauthorized data exposure across organizational boundaries.",
    ],
  },
  /* ---------- course & earlier projects (keep these last) ---------- */
  {
    id: "crop-doctor",
    name: "Crop Doctor & Soil Health Advisor",
    year: 2025,
    icon: "tree",
    status: "earlier",
    blurb: "AI-assisted crop and soil advisory utility for agricultural health guidance.",
    tags: ["Python", "Agriculture Tech", "Data Analysis", "Decision Support"],
    live: null,
    repo: null,
    detail: [
      "An AI-assisted crop and soil guidance advisory utility developed to assist agricultural decision-making.",
      "Evaluates crop condition symptoms and soil indicators to recommend corrective interventions and sustainable soil management practices.",
    ],
  },
  {
    id: "smart-campus-os",
    name: "Smart Campus OS",
    year: 2025,
    icon: "townhall",
    status: "earlier",
    blurb: "Campus operating system and academic workflow automation prototype for campus utilities.",
    tags: ["Software Engineering", "System Design", "Web Systems"],
    live: null,
    repo: null,
    detail: [
      "A modular campus operating system prototype designed for student workflow automation, academic utilities, and campus resource coordination.",
    ],
  },
];

export const statusInfo = {
  deployed: { label: "Deployed", bars: 4, tone: "green" },
  released: { label: "Released", bars: 3, tone: "green" },
  private: { label: "Private", bars: 1, tone: "aqua" },
  earlier: { label: "Course / earlier", bars: 2, tone: "gray" },
};
export const currentProjects = projects.filter((p) => p.status !== "earlier");
export const earlierProjects = projects.filter((p) => p.status === "earlier");

export const skills = [
  { tool: "sword", name: "Languages", items: ["C", "C++", "Python", "Java", "JavaScript", "HTML", "CSS"] },
  { tool: "pickaxe", name: "AI & Machine Learning", items: ["Collaborative Agents", "RAG", "Model Calibration", "Image Segmentation", "OOD Detection"] },
  { tool: "shovel", name: "Web & APIs", items: ["Web Applications", "External APIs", "Authentication", "Figma", "Local Storage"] },
  { tool: "axe", name: "Systems & Security", items: ["RBAC", "AI Guardrails", "Data Structures", "Algorithms", "Diagnostics"] },
  { tool: "hoe", name: "Tools & Platforms", items: ["Git", "GitHub", "Oracle Cloud", "VS Code"] },
];

export const about = {
  name: "Vedant S Tattimani",
  fullName: "Vedant S. Tattimani",
  facts: [
    ["Degree", "B.Tech in Computer Science and Engineering"],
    ["Institution", "KLS Gogate Institute of Technology, Belagavi"],
    ["Graduating", "2029"],
    ["Sem 1 CGPA", "8.53/10"],
    ["Sem 2 SGPA", "8.76/10"],
    ["High School (CBSE)", "Sri Chaitanya, Bangalore"],
    ["Class 10 (ICSE)", "91% (Sharada Residential School)"],
    ["Certification", "OCI AI Foundations Associate"],
    ["Location", "Belagavi, Karnataka, India"],
    ["Phone", "+91 6363380199"],
  ],
  chips: ["Software Engineering", "AI & ML", "Student Developer", "Web Applications"],
  bio: [
    "I am a Computer Science and Engineering undergraduate student at KLS Gogate Institute of Technology, Belagavi, graduating in 2029.",
    "My academic background combines strong core computer science fundamentals (Semester 1 CGPA 8.53/10, Semester 2 SGPA 8.76/10, Class 10 ICSE 91%) with practical system development in C, C++, Python, Java, and JavaScript.",
    "I am focused on building usable end-to-end prototypes with attention to traceability, data integrity, testing, and web interfaces. Certified as an Oracle Cloud Infrastructure AI Foundations Associate.",
  ],
  lookingFor: "Software engineering, AI/ML development, collaborative projects, and student developer opportunities.",
  leadership: [
    { title: "Smart India Hackathon 2026", label: "NORMVAULT (PS 26108)", color: "#e67e22" },
    { title: "OCI AI Foundations Associate", label: "Oracle Certification", color: "#e74c3c" },
    { title: "Hackathons", label: "HackHive · AGRIVISION 2.0 · Syntax", color: "#3498db" },
  ],
};
