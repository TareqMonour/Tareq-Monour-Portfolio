import type { Project, ProjectStatus, ResearchStatus, ResearchType, ResearchWork, TimelineItem } from "@/types";

const personalEmail = "tareqmonour25@gmail.com";
const academicEmail = "tmonour221519@bscse.uiu.ac.bd";

export const profile = {
  name: "Tareq Monour",
  role: "AI Researcher × Data & Systems Engineer",
  brandLine: "Research · AI · Systems",
  url: "https://tareq-monour.vercel.app/",
  portrait: { src: "/images/tareq-monour.png", width: 1071, height: 1402 },
  tagline:
    "Building intelligent systems at the intersection of Agentic AI, Computational Biology, Bioinformatics, and real-world data systems.",
  intro:
    "I work across AI research, biomedical computing, and production software systems—turning complex scientific and operational problems into reliable, interpretable solutions.",
  location: "Dhaka, Bangladesh",
  emails: {
    personal: { label: "Personal email", address: personalEmail, href: `mailto:${personalEmail}` },
    academic: { label: "Academic email", address: academicEmail, href: `mailto:${academicEmail}` },
  },
  github: "https://github.com/TareqMonour",
  linkedin: "https://www.linkedin.com/in/tareq-monour-806267384",
  orcid: "https://orcid.org/0009-0004-6490-4145",
};

export const cvDownloads = {
  academic: { label: "Academic CV", href: "/documents/academic-cv.pdf" },
  industry: { label: "Industry CV", href: "/documents/industry-cv.pdf" },
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Focus", commandLabel: "Research Focus", href: "#focus" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Service", href: "#service" },
  { label: "Skills", href: "#skills" },
  { label: "Honors", href: "#honors" },
  { label: "Contact", href: "#contact" },
];

const university = "United International University";
const academicRecord = {
  degree: "B.Sc. in Computer Science & Engineering",
  shortDegree: "B.Sc. CSE · UIU",
  period: "Feb 2022 — Jun 2026",
  cgpa: "3.95 / 4.00",
  distinction: "Summa Cum Laude",
  fullScholarships: "7×",
  scholarshipLabel: "100% Merit Scholarships",
  additionalScholarships: "Plus 2× 50% and 1× 25% merit scholarships",
};

export const academicFoundation = {
  degree: academicRecord.shortDegree,
  distinction: academicRecord.distinction,
  practice: "Research + Industry",
};

const researchInstitute = "Institute for Advanced Research (IAR), UIU";
const industryOrganization = "System32 · ClinicalStudent";
const liveProjects = {
  singleCell: "https://scrna-ragent.iomics.org",
  lab: "https://www.iomics.org",
};

export const currentRoles = [
  {
    title: "Research Assistant",
    id: "research-assistant",
    track: "academic",
    icon: "research",
    org: researchInstitute,
    period: "Sep 2026 — Present",
    note: "Agentic AI · Spatial Transcriptomics",
    location: profile.location,
    summary: "Developing Agentic-ST for spatial tissue analysis and self-validating LLM research workflows.",
    tags: ["Agentic AI", "Spatial Transcriptomics"],
  },
  {
    title: "Data & Systems Analyst",
    id: "data-systems-analyst",
    track: "industry",
    icon: "systems",
    org: industryOrganization,
    period: "Jul 2026 — Present",
    note: "Healthcare Informatics · Systems QA",
    location: "Remote, USA",
    summary: "Validate healthcare data and compliance logic, test system workflows, and troubleshoot technical issues.",
    tags: ["Healthcare Informatics", "Systems QA"],
  },
] as const;

export const stats = [
  { value: academicRecord.cgpa, label: "CGPA", detail: academicRecord.distinction, icon: "education", tone: "teal" },
  { value: academicRecord.fullScholarships, label: academicRecord.scholarshipLabel, detail: academicRecord.additionalScholarships, icon: "award", tone: "gold" },
  { value: "5", label: "Active Research Works", detail: "AI · Bioinformatics · Medical AI · Cybersecurity", icon: "research", tone: "blue" },
  { value: String(currentRoles.length), label: "Current Professional Roles", detail: academicFoundation.practice, icon: "industry", tone: "teal" },
] as const;

export const focusAreas = [
  {
    title: "Agentic AI",
    icon: "agentic",
    text: "Multi-agent LLM systems, RAG, tool-using workflows, and self-validating scientific pipelines.",
    tags: ["Multi-Agent", "RAG", "LLMs"],
  },
  {
    title: "Bioinformatics & Computational Biology",
    icon: "biology",
    text: "Single-cell genomics, genomic signal processing, and computational modeling of biomedical data.",
    tags: ["scRNA-seq", "Genomics", "Genomic Signals"],
  },
  {
    title: "Spatial Transcriptomics",
    icon: "spatial",
    text: "Study how tissue architecture and cell-to-cell communication relate to the spatial organization of gene expression.",
    tags: ["3D Tissue Architecture", "Cell Communication", "Spatial Genomics"],
  },
  {
    title: "Medical AI & Explainable AI",
    icon: "explainable",
    text: "Medical image analysis and interpretable machine learning for biomedical and clinical decision support.",
    tags: ["Medical Imaging", "XAI", "SHAP/LIME"],
  },
  {
    title: "Cybersecurity & Edge Intelligence",
    icon: "security",
    text: "Study efficient intrusion detection for edge environments, including sparse learning and neuromorphic approaches.",
    tags: ["Intrusion Detection", "SNNs", "Edge AI"],
  },
  {
    title: "Data & Software Systems",
    icon: "systems",
    text: "Reliable full-stack and data-intensive systems for healthcare, research, and real-world operations.",
    tags: ["Backend Systems", "Data Platforms", "Research Infrastructure"],
  },
] as const;

export const researchStatusConfig = {
  ongoing: { label: "Ongoing", tone: "teal" },
  "under-review": { label: "Under Review", tone: "blue" },
  "revision-submitted": { label: "Revision Submitted", tone: "amber" },
  submitted: { label: "Submitted", tone: "blue" },
  accepted: { label: "Accepted", tone: "green" },
  published: { label: "Published", tone: "green" },
  "manuscript-finalizing": { label: "Manuscript Finalizing", tone: "neutral" },
} as const satisfies Record<ResearchStatus, { label: string; tone: string }>;

export const researchTypeLabels: Record<ResearchType, string> = {
  journal: "Journal",
  conference: "Conference",
  preprint: "Preprint",
  manuscript: "Manuscript",
  "research-project": "Research project",
};

export const research: ResearchWork[] = [
  {
    id: "agentic-st",
    title: "Agentic-ST: Autonomous Multi-Agent Reasoning for 3D Tissue Architecture",
    shortTitle: "Agentic-ST",
    description:
      "An autonomous, intent-driven multi-agent framework for deciphering high-resolution 3D tissue architectures in spatial transcriptomics.",
    type: "research-project",
    status: "ongoing",
    category: "Bioinformatics",
    secondaryCategories: ["Agentic AI"],
    year: 2026,
    organization: researchInstitute,
    tags: ["Spatial Transcriptomics", "Agentic AI", "XAI"],
  },
  {
    id: "scrna-ragent",
    title: "scRNA-RAGent: A Multi-Agent Intelligence Framework for Knowledge-Grounded Interpretable Single-Cell RNAseq Analysis.",
    shortTitle: "scRNA-RAGent",
    description:
      "A retrieval-augmented multi-agent web server that combines LLM reasoning, explainability, and interactive analysis for single-cell RNA-seq workflows.",
    type: "journal",
    status: "under-review",
    category: "Bioinformatics",
    secondaryCategories: ["Agentic AI"],
    year: 2026,
    venue: "Nucleic Acids Research",
    tags: ["scRNA-seq", "Agentic AI", "RAG", "LLMs", "XAI"],
    liveUrl: liveProjects.singleCell,
  },
  {
    id: "genesonic",
    title: "GeneSonic: Cancer Cell Identity through Audio Signal Processing and Biomedical Language Models",
    shortTitle: "GeneSonic",
    description:
      "A multimodal cancer modeling pipeline that combines genomic signal representations with biomedical language models for cell identity prediction.",
    type: "journal",
    status: "revision-submitted",
    category: "Medical AI",
    year: 2026,
    venue: "Results in Engineering · Elsevier",
    tags: ["Cancer AI", "Genomic Signals", "Multimodal"],
  },
  {
    id: "green-edge-ids",
    title: "Green Edge Intrusion Detection with Sparse Learning and Neuromorphic SNNs",
    shortTitle: "Green Edge IDS",
    description:
      "An energy-efficient intrusion detection architecture using hybrid sparse autoencoders and spiking neural networks for edge environments.",
    type: "journal",
    status: "submitted",
    category: "Cybersecurity",
    year: 2026,
    venue: "Engineering Applications of Artificial Intelligence · Elsevier",
    tags: ["SNN", "Sparse Learning", "Edge AI"],
  },
  {
    id: "vision-mamba-endoscopy",
    title: "Interpretable Multi-Task Vision Mamba for Retinex-Guided Endoscopic Diagnosis",
    shortTitle: "Vision Mamba Endoscopy",
    description:
      "A medical vision pipeline combining enhancement, diagnosis, multi-task learning, and explainability for endoscopic imagery.",
    type: "manuscript",
    status: "manuscript-finalizing",
    category: "Medical AI",
    year: 2026,
    tags: ["Vision Mamba", "Medical Imaging", "XAI"],
  },
  {
    id: "acoustic-nids",
    title: "Acoustic-NIDS: Spectrogram-Based Zero-Day Intrusion Detection",
    shortTitle: "Acoustic-NIDS",
    description:
      "A lightweight zero-day NIDS that transforms network traffic into audio representations and learns with a hybrid SAE-CNN-BiLSTM architecture.",
    type: "manuscript",
    status: "manuscript-finalizing",
    category: "Cybersecurity",
    year: 2026,
    tags: ["Spectrogram", "CNN-BiLSTM", "Zero-Day"],
  },
];

export const projectStatusLabels: Record<ProjectStatus, string> = {
  live: "Live",
  completed: "Completed",
  research: "Research",
  archived: "Archived",
};

export const projects: Project[] = [
  {
    id: "scrna-ragent",
    title: "ScRNA-RAGent",
    description:
      "End-to-end agentic AI platform for interpretable single-cell RNA-seq analysis and conversational biological reasoning.",
    tech: ["Python", "LangChain", "Gemini", "Next.js", "Supabase"],
    category: "AI Platform",
    featured: true,
    achievement: "FYDP Champion · Spring ’26",
    liveUrl: liveProjects.singleCell,
  },
  {
    id: "uiu-rideshare",
    title: "UIU RideShare",
    description:
      "Campus ride-matching platform with route-aware workflows, relational data modeling, and secure role-based access.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "Docker"],
    category: "Full-Stack",
  },
  {
    id: "iomics-lab",
    title: "iOmics Lab Website",
    description:
      "Official research portal for lab management, publication showcasing, and academic workflow support.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "Tailwind"],
    category: "Research Systems",
    featured: true,
    liveUrl: liveProjects.lab,
  },
  {
    id: "nest-ease",
    title: "NestEase",
    description:
      "Unified home solutions platform for rentals, maintenance, and item exchange with modular backend architecture.",
    tech: ["React", "Next.js", "NestJS", "PostgreSQL"],
    category: "Full-Stack",
    githubUrl: `${profile.github}/nest-ease`,
  },
  {
    id: "pi-watch",
    title: "Pi-Watch",
    description:
      "24/7 edge AI surveillance system for facial recognition and real-time hazard detection on Raspberry Pi.",
    tech: ["Python", "OpenCV", "Raspberry Pi"],
    category: "Edge AI",
    achievement: "1st Runner-Up · UIU Project Show",
  },
  {
    id: "pawsitive",
    title: "Pawsitive",
    description:
      "Relational pet adoption platform connecting shelters and adopters with streamlined welfare tracking.",
    tech: ["PHP", "MySQL", "Tailwind CSS"],
    category: "Web Platform",
    githubUrl: `${profile.github}/Pet_Adaptation`,
  },
];

export const serviceItems = [
  {
    title: "Undergraduate Teaching Assistant",
    category: "Teaching",
    org: university,
    icon: "teaching",
    period: "Nov 2024 — Jun 2026",
    text: "Facilitated laboratory instruction, code debugging, assessment, and student support across core CSE courses.",
    courses: [
      { title: "Introduction to Computer Systems", icon: "course" },
      { title: "Structured Programming Language", icon: "engineering" },
      { title: "Data Structures & Algorithms I/II", icon: "engineering" },
      { title: "Electronics", icon: "circuit" },
      { title: "Microprocessors & Microcontrollers", icon: "processor" },
    ],
    focus: ["Lab instruction", "Code debugging", "Assessment", "Student mentoring"],
  },
  {
    title: "Academic Grader",
    category: "Assessment",
    org: university,
    icon: "assessment",
    period: "Oct 2023 — Oct 2024",
    text: "Evaluated programming assignments, provided technical feedback, and supported undergraduate academic progression.",
    details: ["Programming Assessment", "Technical Feedback", "Academic Support"],
  },
  {
    title: "Student Leadership",
    category: "Leadership",
    org: "UIU Computer Club · Pioneer Student & Welfare Association",
    icon: "leadership",
    period: "UIU & Community",
    text: "Contributed to student communities through technical leadership, club operations, and welfare initiatives.",
    details: ["Rising Star · UIUCCL", "Executive Member · UIUCCL", "IT Secretary · PSWA"],
  },
] as const;

export const timeline: TimelineItem[] = [
  ...currentRoles,
  {
    period: "Jun 2025 — Present",
    title: "Researcher",
    org: "iOmics Lab, UIU",
    track: "academic",
    summary: "Developed the scRNA-RAGent multi-agent prototype for interpretable single-cell RNA-seq analysis. Previously an undergraduate researcher in the lab.",
    tags: ["scRNA-seq", "RAG", "Explainable AI"],
  },
  ...serviceItems.filter(({ icon }) => icon !== "leadership").map(({ title, org, period, text }): TimelineItem => ({
    title, org, period, summary: text, location: profile.location, track: "academic",
  })),
  {
    period: "Jun 2026",
    title: "Systems Support Intern",
    org: industryOrganization,
    location: "Remote, USA",
    track: "industry",
    summary: "Supported a healthcare informatics platform for clinical compliance and placement workflows.",
  },
  {
    period: academicRecord.period,
    title: academicRecord.degree,
    org: university,
    track: "education",
    summary: `CGPA ${academicRecord.cgpa} · ${academicRecord.distinction} · ${academicRecord.fullScholarships} full merit scholarship.`,
  },
  {
    period: "2019",
    title: "Higher Secondary Certificate · Science",
    org: "Police Lines School & College, Rangpur",
    track: "education",
    summary: "GPA 5.00/5.00 · General Grade Board Scholarship.",
  },
  {
    period: "2017",
    title: "Secondary School Certificate · Science",
    org: "Cantonment Public School & College, Saidpur",
    track: "education",
    summary: "GPA 5.00/5.00.",
  },
];

export const skillGroups = [
  {
    title: "AI & Machine Learning",
    icon: "explainable",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Transformers", "Deep Learning", "SHAP/LIME"],
  },
  {
    title: "Agentic & Generative AI",
    icon: "agentic",
    skills: ["LangChain", "RAG", "LLMs/vLLMs", "Multi-Agent Systems", "Prompt & Tool Workflows", "XAI"],
  },
  {
    title: "Bioinformatics",
    icon: "biology",
    skills: ["scRNA-seq", "Spatial Transcriptomics", "Single-Cell Genomics", "Genomic Signal Processing", "SNNs"],
  },
  {
    title: "Software & Data Systems",
    icon: "systems",
    skills: ["PHP", "Next.js", "React", "NestJS", "Node.js", "FastAPI", "PostgreSQL", "MySQL", "MongoDB", "Supabase"],
  },
  {
    title: "Engineering & Cloud",
    icon: "tools",
    skills: ["Docker", "AWS/GCP", "Git/GitHub", "Linux", "Jira", "Figma", "LaTeX", "Bash"],
  },
] as const;

export const honors = [
  {
    title: "Champion · Final Year Design Project",
    meta: "UIU CSE Project Show · Spring 2026",
    icon: "trophy",
    featured: true,
  },
  {
    title: "1st Runner-Up · Microprocessor & Microcontroller Lab",
    meta: "UIU CSE Project Show · Spring 2025",
    icon: "medal",
    featured: true,
  },
  {
    title: `${academicRecord.fullScholarships} ${academicRecord.scholarshipLabel}`,
    meta: academicRecord.additionalScholarships,
    icon: "education",
    featured: true,
  },
  {
    title: "Rising Star Award",
    meta: "UIU Computer Club",
    icon: "award",
  },
  {
    title: "Leadership & Service",
    meta: "Executive Member · UIUCCL · IT Secretary · PSWA",
    icon: "leadership",
  },
  {
    title: "Champion · UIU VC Cup Cricket",
    icon: "trophy",
    meta: "Seasons 1 & 2",
  },
] as const;

export const ecosystem = [
  { id: "agentic", title: "Agentic AI", icon: "agentic", subtitle: "Multi-agent reasoning" },
  { id: "bioinformatics", title: "Bioinformatics", icon: "bioinformatics", subtitle: "scRNA-seq" },
  { id: "biology", title: "Computational Biology", icon: "biology", subtitle: "Biomedical modeling" },
  { id: "spatial", title: "Spatial Transcriptomics", icon: "spatial", subtitle: "Tissue architecture" },
  { id: "medical", title: "Explainable & Medical AI", icon: "explainable", subtitle: "Imaging and interpretability" },
  { id: "security", title: "Cybersecurity", icon: "security", subtitle: "Edge intrusion detection" },
] as const;
