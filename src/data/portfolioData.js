export const SITE_META = {
  brand: "PRANAVI.EXE",
  mark: "NP_01",
  name: "NEELA PRANAVI",
  firstName: "NEELA",
  lastName: "PRANAVI.",
  role: "AI/ML ENGINEER",
  location: "HYDERABAD, INDIA",
  status: "ONLINE",
  availability: "STUDENT / OPEN TO OPPORTUNITIES",
};

export const NAV_ITEMS = [
  { id: "index", label: "INDEX" },
  { id: "about", label: "ABOUT" },
  { id: "expertise", label: "EXPERTISE" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
  { id: "research", label: "RESEARCH" },
  { id: "contact", label: "CONTACT" },
];

export const HERO_DATA = {
  statements: [
    "I BUILD INTELLIGENT SYSTEMS.",
    "I ENGINEER WHAT'S NEXT.",
  ],
  disciplines: [
    "AI/ML ENGINEER",
    "GENERATIVE AI",
    "PYTHON BACKEND DEVELOPMENT",
  ],
};

export const ABOUT_DATA = {
  sectionCode: "01 / ABOUT THE ENGINEER",
  statement:
    "Building intelligent systems at the intersection of AI, software engineering and real-world problem solving.",
  paragraphs: [
    "I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, interested in developing intelligent applications using Machine Learning, Generative AI, NLP and backend engineering.",
    "I enjoy transforming ideas into practical software solutions, exploring emerging AI technologies, and building systems that combine intelligent models with scalable application development.",
    "My experience includes AI-powered applications, recommendation systems, backend development, semantic search, machine learning models, and LLM-based applications.",
  ],
  identityPanel: [
    { key: "IDENTITY", value: "AI/ML ENGINEER" },
    { key: "SPECIALIZATION", value: "ARTIFICIAL INTELLIGENCE & MACHINE LEARNING" },
    { key: "FOCUS", value: "GENERATIVE AI / NLP / BACKEND ENGINEERING" },
    { key: "LOCATION", value: "HYDERABAD, INDIA" },
    { key: "EDUCATION", value: "B.TECH CSE - AI & ML" },
    { key: "CURRENT STATUS", value: "STUDENT / OPEN TO OPPORTUNITIES" },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    code: "CAT_01",
    label: "PROGRAMMING",
    summary: "Core languages for algorithmic logic, backend services, and relational querying.",
    connections: ["ai-ml", "backend", "databases", "core-cs"],
    items: ["Python", "Java", "C", "SQL"],
  },
  {
    id: "ai-ml",
    code: "CAT_02",
    label: "AI / MACHINE LEARNING",
    summary: "Statistical learning, neural architectures, vision pipelines, and ranking systems.",
    connections: ["programming", "generative-ai", "tools"],
    items: [
      "Machine Learning",
      "NLP",
      "Computer Vision",
      "TensorFlow",
      "Scikit-learn",
      "CNN",
      "Recommendation Systems",
    ],
  },
  {
    id: "generative-ai",
    code: "CAT_03",
    label: "GENERATIVE AI",
    summary: "LLM orchestration, retrieval-augmented pipelines, semantic embeddings, and agentic workflows.",
    connections: ["ai-ml", "backend", "databases"],
    items: [
      "Generative AI",
      "Large Language Models",
      "LangChain",
      "Prompt Engineering",
      "RAG",
      "AI Agents",
      "Embeddings",
      "Semantic Search",
    ],
  },
  {
    id: "backend",
    code: "CAT_04",
    label: "BACKEND",
    summary: "API architecture, application servers, and rapid AI interface prototyping.",
    connections: ["programming", "generative-ai", "databases", "cloud-devops"],
    items: ["FastAPI", "Django", "REST APIs", "Streamlit"],
  },
  {
    id: "databases",
    code: "CAT_05",
    label: "DATABASES",
    summary: "Relational storage paired with high-dimensional vector indexing for semantic retrieval.",
    connections: ["programming", "generative-ai", "backend"],
    items: ["PostgreSQL", "SQL", "pgvector"],
  },
  {
    id: "cloud-devops",
    code: "CAT_06",
    label: "CLOUD / DEVOPS",
    summary: "Containerized packaging, automated workflows, and cloud deployment pipelines.",
    connections: ["backend", "tools"],
    items: ["AWS", "Docker", "GitHub Actions", "Cloud Deployment"],
  },
  {
    id: "tools",
    code: "CAT_07",
    label: "TOOLS",
    summary: "Development environments, experiment notebooks, version control, and workflow automation.",
    connections: ["ai-ml", "cloud-devops"],
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
      "ServiceNow Flow Designer",
    ],
  },
  {
    id: "core-cs",
    code: "CAT_08",
    label: "CORE CS",
    summary: "Foundational computer science principles underpinning reliable systems engineering.",
    connections: ["programming", "databases"],
    items: [
      "Data Structures and Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const EXPERIENCE_DATA = [
  {
    id: "EXP_01",
    indexLabel: "EXPERIENCE 01",
    role: "SOFTWARE DEVELOPMENT INTERN",
    organization: "INFOSYS SPRINGBOARD INTERNSHIP 6.0",
    period: "September 2025 – December 2025",
    mode: "Remote",
    highlights: [
      "Developed an AI-powered Talent Link platform using Django.",
      "Implemented backend functionality and secure authentication.",
      "Built platform functionality supporting more than 100 users.",
      "Collaborated on AI analytics and automation features.",
      "Contributed to streamlining platform workflows and reducing manual processes.",
    ],
    technologies: [
      "Django",
      "Python",
      "Backend Development",
      "AI Application Development",
    ],
  },
  {
    id: "EXP_02",
    indexLabel: "EXPERIENCE 02",
    role: "AI & PROMPT ENGINEERING INTERN",
    organization: "VAULTOFCODES",
    period: "June 2024 – August 2024",
    mode: "Remote",
    highlights: [
      "Developed GPT-powered AI applications using Python and Streamlit.",
      "Integrated LLM capabilities into applications.",
      "Used LangChain for AI application development.",
      "Worked on automation of document-processing tasks.",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "LangChain",
      "Generative AI",
      "Prompt Engineering",
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: "careerpilot-ai",
    number: "PROJECT 01",
    code: "SYS_PRJ_01",
    title: "CAREERPILOT AI",
    year: "2025",
    category: "AI / NLP / RECOMMENDATION SYSTEM / GENERATIVE AI",
    description:
      "CareerPilot AI is an LLM-powered career recommendation platform designed to analyze resumes, identify relevant skills, and provide personalized job recommendations and career assistance.",
    features: [
      "Resume analysis",
      "Personalized job matching",
      "Semantic job search",
      "Embedding-based similarity ranking",
      "AI agents",
      "Tool calling",
      "Memory",
      "Retrieval-Augmented Generation",
      "AI-powered career discovery",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "LLMs",
      "NLP",
      "Sentence Transformers",
      "PostgreSQL",
      "pgvector",
      "Embeddings",
      "RAG",
    ],
    // Editable placeholders — populate when verified public URLs are available
    githubUrl: null,
    demoUrl: null,
    pipelineType: "careerpilot",
    pipelineStages: [
      {
        id: "resume",
        label: "RESUME",
        tag: "INPUT_01",
        detail: "Ingests candidate resume document for structured parsing and section segmentation.",
        stack: ["Python", "FastAPI", "NLP"],
      },
      {
        id: "skills",
        label: "SKILL EXTRACTION",
        tag: "PROC_02",
        detail: "Identifies core technical competencies, domain keywords, and experience signals.",
        stack: ["NLP", "LLMs", "LangChain"],
      },
      {
        id: "embeddings",
        label: "EMBEDDING GENERATION",
        tag: "VEC_03",
        detail: "Encodes extracted skill profiles into dense semantic vector representations.",
        stack: ["Sentence Transformers", "Embeddings"],
      },
      {
        id: "semantic-search",
        label: "SEMANTIC SEARCH",
        tag: "RETR_04",
        detail: "Queries indexed role vectors using pgvector similarity search inside PostgreSQL.",
        stack: ["PostgreSQL", "pgvector", "RAG"],
      },
      {
        id: "job-matching",
        label: "JOB MATCHING",
        tag: "RANK_05",
        detail: "Ranks candidate-to-role alignment via embedding-based similarity and tool calling.",
        stack: ["AI Agents", "Tool Calling"],
      },
      {
        id: "recommendations",
        label: "CAREER RECOMMENDATIONS",
        tag: "OUT_06",
        detail: "Delivers personalized career discovery and contextual guidance backed by agent memory.",
        stack: ["Memory", "RAG", "LLMs"],
      },
    ],
  },
  {
    id: "crop-protection-model",
    number: "PROJECT 02",
    code: "SYS_PRJ_02",
    title: "CROP PROTECTION MODEL",
    year: "2024",
    category: "MACHINE LEARNING / COMPUTER VISION / AGRICULTURE",
    description:
      "A CNN-based crop disease classification system designed to identify plant diseases using image-based machine learning.",
    features: [
      "Developed a CNN-based crop disease classification model",
      "Used TensorFlow and Keras",
      "Implemented preprocessing and image augmentation",
      "Trained and evaluated the model using an augmented dataset containing more than 10,000 plant images",
      "Achieved 92% classification accuracy in the reported evaluation setup",
    ],
    metrics: [
      {
        label: "REPORTED ACCURACY",
        value: "92%",
        qualifier: "In the reported evaluation setup",
      },
      {
        label: "AUGMENTED DATASET",
        value: "10,000+",
        qualifier: "Plant images used for training & evaluation",
      },
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "Computer Vision",
      "Image Augmentation",
    ],
    // Editable placeholders — populate when verified public URLs are available
    githubUrl: null,
    demoUrl: null,
    pipelineType: "crop",
    pipelineStages: [
      {
        id: "input-image",
        label: "INPUT IMAGE",
        tag: "IMG_01",
        detail: "Captures raw plant leaf image input from the augmented 10,000+ image corpus.",
        stack: ["Computer Vision", "Python"],
      },
      {
        id: "preprocessing",
        label: "IMAGE PREPROCESSING",
        tag: "AUG_02",
        detail: "Applies normalization and image augmentation transforms for generalization.",
        stack: ["Image Augmentation", "Keras"],
      },
      {
        id: "cnn-model",
        label: "CNN MODEL",
        tag: "NET_03",
        detail: "Processes spatial image tensors through convolutional neural network layers.",
        stack: ["TensorFlow", "Keras", "CNN"],
      },
      {
        id: "feature-extraction",
        label: "FEATURE EXTRACTION",
        tag: "MAP_04",
        detail: "Learns hierarchical visual patterns distinguishing healthy and diseased foliage.",
        stack: ["CNN", "Computer Vision"],
      },
      {
        id: "classification",
        label: "CLASSIFICATION",
        tag: "EVAL_05",
        detail: "Outputs crop disease class prediction — 92% accuracy in the reported evaluation setup.",
        stack: ["TensorFlow", "Evaluation"],
      },
    ],
  },
];

export const RESEARCH_DATA = {
  sectionCode: "05 / RESEARCH & PUBLICATION",
  identifier: "RES_PUB // ICISDC-2026",
  title: "Predictive Career Path Analysis Using Machine Learning and Skill Analytics",
  conference: "ICISDC 2026",
  institution: "SRM Institute of Science and Technology, Chennai",
  participationNote: "Participated in ICISDC 2026 — Conference associated with SRM Institute of Science and Technology, Chennai.",
  keywords: [
    "Machine Learning",
    "Skill Analytics",
    "Predictive Modeling",
    "Career Path Analysis",
  ],
  // Editable placeholder — populate only if an official verified publication link is provided
  publicationUrl: null,
};

export const EDUCATION_DATA = [
  {
    id: "EDU_01",
    indexLabel: "EDUCATION 01",
    institution: "MALLA REDDY ENGINEERING COLLEGE FOR WOMEN",
    degree: "B.Tech",
    field: "Computer Science Engineering – Artificial Intelligence & Machine Learning",
    period: "August 2023 – August 2027",
    metricLabel: "CGPA",
    metricValue: "9.36 / 10",
    location: "Hyderabad, India",
  },
  {
    id: "EDU_02",
    indexLabel: "EDUCATION 02",
    institution: "NARAYANA JUNIOR COLLEGE",
    degree: "Intermediate – MPC",
    field: "Mathematics, Physics & Chemistry",
    period: "July 2021 – July 2023",
    metricLabel: "PERCENTAGE",
    metricValue: "91.7%",
    location: "Hyderabad, India",
  },
];

export const CERTIFICATIONS_DATA = [
  {
    id: "CRED_01",
    issuer: "INFOSYS SPRINGBOARD",
    title: "AIML Foundations",
    domain: "Artificial Intelligence & ML",
  },
  {
    id: "CRED_02",
    issuer: "INFOSYS SPRINGBOARD",
    title: "Deep Learning",
    domain: "Neural Networks",
  },
  {
    id: "CRED_03",
    issuer: "CISCO",
    title: "Python Essentials",
    domain: "Programming",
  },
  {
    id: "CRED_04",
    issuer: "CISCO",
    title: "JavaScript Essentials",
    domain: "Programming",
  },
  {
    id: "CRED_05",
    issuer: "SERVICENOW",
    title: "Micro-Certification",
    domain: "Platform & Automation",
  },
  {
    id: "CRED_06",
    issuer: "SALESFORCE",
    title: "Salesforce Certified Platform Developer",
    domain: "Cloud Platform Development",
  },
  {
    id: "CRED_07",
    issuer: "CAMBRIDGE",
    title: "English C1 Advanced Certification",
    subtitle: "Professional Level English Proficiency",
    domain: "Communication",
  },
];

export const CODING_PROFILE_DATA = {
  sectionCode: "08 / CODING ACTIVITY",
  platform: "CODECHEF",
  username: "mrecw23rh1a",
  // Editable placeholder — populate only once the exact live profile URL is confirmed
  profileUrl: null,
};

export const CONTACT_DATA = {
  sectionCode: "09 / ESTABLISH CONNECTION",
  headline: "LET'S BUILD SOMETHING INTELLIGENT.",
  supportingText:
    "Interested in AI/ML opportunities, internships, research collaborations and innovative software projects.",
  email: "neelapranavi@gmail.com",
  phoneDisplay: "+91-9010804647",
  phoneHref: "tel:+919010804647",
  linkedinUrl: "https://linkedin.com/in/pranavi-neela",
  linkedinDisplay: "linkedin.com/in/pranavi-neela",
  githubUrl: "https://github.com/Neelapranavi",
  githubDisplay: "github.com/Neelapranavi",
};
