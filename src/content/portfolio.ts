export interface HeroPillar {
  id: string;
  label: string;
  headline: string;
  summary: string;
  highlightProject: string;
  targetHref: string;
}

export interface HeroMetric {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  context: string;
}

export interface EducationItem {
  id: string;
  period: string;
  grade: string;
  degree: string;
  institution: string;
  focusSummary: string;
  highlight?: string;
}

export interface ResearchItem {
  id: string;
  status: string;
  role: string;
  venue: string;
  title: string;
  summary: string;
  methodology: string;
  metrics: string[];
  imageUrl?: string;
  imageAlt?: string;
  links: Array<{ label: string; url: string }>;
}

export type ProjectCategory =
  | 'All'
  | 'Computer Vision'
  | 'LLM & Data'
  | 'Mobile / Flutter';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'All'>;
  categories: Array<Exclude<ProjectCategory, 'All'>>;
  title: string;
  tech: string[];
  summary: string;
  architectureDetails: string;
  highlights: string[];
  imageUrl?: string;
  imageAlt?: string;
  githubUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle?: string;
  items: string[];
  subSections?: Array<{ title: string; items: string[] }>;
}

export const PROFILE = {
  name: 'Md. Sajedur Rahman',
  initials: 'SR',
  title: 'Aspiring AI & Software Engineer',
  tagline: 'Building Intelligent Solutions with AI and Data',
  intro:
    'Computer Science & Engineering graduate (AI Major) focused on Computer Vision, Medical Imaging, Explainable AI, and cross-platform Flutter applications.',
  aboutNarrative: [
    'Focused on bridging deep learning research with practical, production-minded mobile and software tools across computer vision, explainable medical imaging, and cross-platform Flutter applications.',
    'Currently preparing for a fully funded graduate scholarship abroad (2027–2028) to advance research and engineering in applied artificial intelligence and scalable software systems.',
  ],
  githubUrl: 'https://github.com/engineersajid',
  linkedinUrl: 'https://www.linkedin.com/in/researchersajid',
} as const;

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'vision',
    label: 'Computer Vision',
    headline: 'Fine-Grained Botanical & Agricultural Datasets',
    summary:
      'Published MangoClassify-12 in Elsevier Data in Brief and built MangoFusionNet for real-time cultivar identification.',
    highlightProject: 'MangoClassify-12 · MangoFusionNet',
    targetHref: '#research',
  },
  {
    id: 'medical',
    label: 'Medical & Explainable AI',
    headline: 'Multi-View Thoracic Radiograph Fusion',
    summary:
      'Developed MedFusionNet using Swin-Transformers and Grad-CAM attention maps across 25,825 chest radiograph instances.',
    highlightProject: 'MedFusionNet Thesis',
    targetHref: '#research',
  },
  {
    id: 'flutter',
    label: 'Flutter & Applied AI',
    headline: 'Cross-Platform Mobile & LLM Workflows',
    summary:
      'Built production-minded Flutter clients, RAG document assistants, and structured summarization tools with Dart and Python.',
    highlightProject: 'Featured Builds',
    targetHref: '#projects',
  },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'cgpa',
    value: 3.91,
    decimals: 2,
    suffix: ' / 4.00',
    label: 'B.Sc. & Diploma CGPA',
    context: 'B.Sc. CSE (AI Major) at BUBT · Class Representative (2022–2026)',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'bsc-bubt',
    period: '2022 – 2026',
    grade: 'CGPA: 3.91 / 4.00',
    degree: 'B.Sc. in Computer Science and Engineering (Major in AI)',
    institution: 'Bangladesh University of Business and Technology (BUBT)',
    focusSummary:
      'Specialized in Artificial Intelligence, Machine Learning, Neural Networks, Data Mining, and Cyber Security, culminating in the MedFusionNet undergraduate thesis.',
    highlight: 'Served as Class Representative (2022–2026)',
  },
  {
    id: 'diploma-api',
    period: '2021',
    grade: 'CGPA: 3.91 / 4.00',
    degree: 'Diploma in Engineering in Computer Technology',
    institution: 'Anowara Polytechnic Institute',
    focusSummary:
      'Built core foundations in software programming, relational databases, computer networks, and applied system engineering.',
  },
  {
    id: 'ssc-fulbari',
    period: '2016',
    grade: 'GPA: 3.56 / 5.00',
    degree: 'Secondary School Certificate (SSC), Science',
    institution: 'Fulbari Model High School',
    focusSummary:
      'Completed secondary science curriculum with strong analytical and mathematical foundations.',
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'mangoclassify-12',
    status: 'Published',
    role: 'First Author',
    venue: 'Elsevier Data in Brief (Vol. 59, 112037, 2025)',
    title: 'MangoClassify-12',
    summary:
      'High-resolution benchmark dataset of 12 native Bangladeshi mango varieties comprising 3,900 images for fine-grained agricultural computer vision.',
    methodology:
      'Curated, verified, and standardized 3,900 high-resolution images covering 12 native Bangladeshi mango cultivars to provide an open benchmark for fine-grained botanical classification.',
    metrics: [
      '3,900 High-Resolution Images',
      '12 Native Mango Varieties',
      'Peer-Reviewed Dataset Paper',
    ],
    imageUrl: '/src/assets/images/research_mango_dataset_1796953563541.jpg',
    imageAlt: 'Fresh native Bangladeshi mango cultivars arranged on dark slate in natural window light',
    links: [
      { label: 'Paper DOI', url: 'https://doi.org/10.1016/j.dib.2025.112037' },
      { label: 'Kaggle Dataset', url: 'https://doi.org/10.34740/KAGGLE/DSV/12460544' },
    ],
  },
  {
    id: 'mangofusionnet',
    status: 'Under Review',
    role: 'First Author',
    venue: 'Manuscript Under Peer Review',
    title: 'MangoFusionNet',
    summary:
      'Automated mango variety identification integrated with a Flutter mobile application.',
    methodology:
      'Engineered an end-to-end cultivar classification architecture deployed behind a REST inference endpoint paired with a cross-platform Flutter client for real-time mobile recognition.',
    metrics: [
      'End-to-End Mobile Deployment',
      'Fine-Grained Cultivar Classification',
      'Real-Time API Inference',
    ],
    imageUrl: '/src/assets/images/research_mangofusion_scan_1796954143118.jpg',
    imageAlt: 'Smartphone scanning a fresh ripe mango for automated cultivar identification',
    links: [
      {
        label: 'Mobile Client Repo',
        url: 'https://github.com/engineersajid/mangoFusionNetMobileApp',
      },
    ],
  },
  {
    id: 'medfusionnet',
    status: 'Completed Thesis',
    role: 'Thesis Researcher',
    venue: 'Supervised by Ahmed Shafkat · BUBT',
    title: 'MedFusionNet (Undergraduate Thesis)',
    summary:
      'MedFusionNet: A Multi-View Feature Fusion Framework Using Swin-Transformers for Automated Thoracic Disease Classification from Chest Radiographs.',
    methodology:
      'Designed and evaluated a multi-view Swin-Transformer feature fusion architecture across 25,825 image-label instances (25,148 unique chest radiographs) covering 10 thoracic disease classes with Grad-CAM explainability.',
    metrics: [
      '25,825 Image-Label Instances',
      '25,148 Unique Chest Radiographs',
      '10 Thoracic Disease Classes',
    ],
    imageUrl: '/src/assets/images/research_thoracic_ai_1796916692450.jpg',
    imageAlt: 'Chest radiograph visualization with Grad-CAM cyan and emerald neural attention highlights',
    links: [],
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'mangofusionnet-app',
    category: 'Mobile / Flutter',
    categories: ['Mobile / Flutter', 'Computer Vision'],
    title: 'MangoFusionNet Mobile App',
    tech: ['Flutter', 'Dart', 'REST API', 'JSON'],
    summary:
      'Pick a mango photo, sends an API call to the deployed model, displays predicted class name and confidence score, and local mango_info.json provides nutritional benefits and seasonal availability.',
    architectureDetails:
      'Flutter mobile client that lets users pick a mango photo, sends an API call to the deployed MangoFusionNet model, renders the predicted cultivar and confidence score, and enriches results from local mango_info.json.',
    highlights: [
      'Real-time cultivar classification via deployed model REST API',
      'Displays predicted class name alongside model confidence score',
      'Offline nutritional benefits and seasonal availability via mango_info.json',
    ],
    imageUrl: '/src/assets/images/research_mangofusion_scan_1796954143118.jpg',
    imageAlt: 'Smartphone camera scanning a ripe mango for cultivar identification',
    githubUrl: 'https://github.com/engineersajid/mangoFusionNetMobileApp',
  },
  {
    id: 'ai-summarizer-tool',
    category: 'LLM & Data',
    categories: ['LLM & Data'],
    title: 'AI Summarizer Tool',
    tech: ['Python', 'Streamlit', 'Gemini Flash API'],
    summary:
      'Turns messy input into three summary levels: short abstract, medium overview, and detailed per-topic summary.',
    architectureDetails:
      'Python and Streamlit application powered by the Gemini Flash API to transform unstructured text into short abstracts, medium overviews, and detailed per-topic breakdowns.',
    highlights: [
      'Three structured summary levels from unstructured text',
      'Interactive Streamlit web interface',
    ],
    imageUrl: '/src/assets/images/project_ai_summarizer_1796954146137.jpg',
    imageAlt: 'Laptop displaying a three-tier structured project summary dashboard',
  },
  {
    id: 'ai-document-assistant-rag',
    category: 'LLM & Data',
    categories: ['LLM & Data'],
    title: 'AI Document Assistant / RAG',
    tech: ['Python', 'Embeddings', 'Vector Database', 'LLM'],
    summary:
      'Finds answers from PDF documents using embeddings, chunking, and a vector database, with an LLM generating grounded answers.',
    architectureDetails:
      'Retrieval-Augmented Generation pipeline built in Python that chunks PDF documents, computes dense embeddings, indexes vectors for similarity search, and synthesizes grounded answers with an LLM.',
    highlights: [
      'Document chunking and dense embedding indexing for PDFs',
      'Vector database similarity search for relevant context',
      'Grounded LLM responses anchored to retrieved passages',
    ],
    imageUrl: '/src/assets/images/project_rag_vector_1796954144311.jpg',
    imageAlt: 'Layered PDF documents connected through cobalt and emerald vector retrieval nodes',
  },
  {
    id: 'tictactoe-online',
    category: 'Mobile / Flutter',
    categories: ['Mobile / Flutter'],
    title: 'TicTacToe Online',
    tech: ['Flutter', 'Dart', 'Firebase'],
    summary:
      'Real-time multiplayer mobile game featuring online room creation and room-ID play.',
    architectureDetails:
      'Cross-platform Flutter game synchronized in real time with Firebase so players can create rooms and join matches via room ID.',
    highlights: [
      'Real-time multiplayer board synchronization with Firebase',
      'Online room creation and room-ID matchmaking',
      'Clean cross-platform Flutter interface',
    ],
    imageUrl: '/src/assets/images/project_tictactoe_mobile_1796954144396.jpg',
    imageAlt: 'Smartphone screen displaying a cobalt-blue and emerald-green TicTacToe game board',
    githubUrl: 'https://github.com/engineersajid',
  },
  {
    id: 'bubt-cover-page-generator',
    category: 'Mobile / Flutter',
    categories: ['Mobile / Flutter'],
    title: 'BUBT Cover Page Generator',
    tech: ['Flutter', 'Dart', 'PDF Generation'],
    summary:
      'Generates institutional BUBT cover pages and lab report PDFs, complete with downloadable APK.',
    architectureDetails:
      'Flutter utility app generating formatted institutional BUBT assignment cover pages and lab report PDFs directly on mobile, packaged with a downloadable APK.',
    highlights: [
      'Automated institutional BUBT cover page and lab report PDF export',
      'Structured form input for rapid academic formatting',
      'Packaged with a downloadable Android APK',
    ],
    githubUrl: 'https://github.com/engineersajid',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Core Stack & XAI',
    items: [
      'Python',
      'PyTorch',
      'NumPy',
      'Pandas',
      'OpenCV',
      'YOLO',
      'Swin / Vision Transformers',
      'Grad-CAM & SHAP',
    ],
  },
  {
    id: 'llm-data',
    title: 'LLM & Data',
    subtitle: 'Concepts Known',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'Embeddings',
      'Vector Databases',
      'Gemini API',
    ],
  },
  {
    id: 'software-mobile',
    title: 'Software & Mobile',
    items: ['Flutter', 'Dart', 'Firebase', 'SQL', 'MongoDB'],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    items: [
      'Git/GitHub',
      'Google Colab',
      'Android Studio',
      'VS Code',
      'Jupyter Notebook',
      'Kaggle',
      'Claude',
      'Gemini',
      'Muse',
      'Kali Linux',
    ],
  },
];

export const TRAININGS_AND_COURSES = {
  training: {
    title: 'Ostad Flutter Development Course',
    duration: '6 Months',
    summary:
      'Hands-on training in Flutter app structure, widgets, state management, navigation between screens, Firebase integration, and building and shipping real apps (MangoFusionNet app, TicTacToe Online, Cover Page Generator).',
  },
  coursework: [
    'Artificial Intelligence',
    'Machine Learning',
    'Neural Network and Fuzzy Systems',
    'Data Mining',
    'Cyber Security',
  ],
};

export const CYBER_SECURITY = {
  description:
    'Cyber Security coursework covering SQL injection, CSRF, reverse engineering, social engineering, and CORS.',
  topics: ['SQL Injection', 'CSRF', 'Reverse Engineering', 'Social Engineering', 'CORS'],
  rankPlaceholder: 'Top 5 Finisher — Cyber Security Contest',
};

export const WORK_EXPERIENCE = {
  period: 'July 2026 – November 2026',
  role: 'Data Analyst',
  company: 'Intelligent Image Management Limited',
  location: 'Mirpur DOHS, Dhaka',
  description:
    'Manually corrected AI-transcribed historical handwritten entries and linked each entry to the correct archival page.',
};
