export const RESUME_FILE = {
  url: '/PK_Akthar_Ahmadhu_Resume(1).pdf',
  filename: 'PK_Akthar_Ahmadhu_Resume(1).pdf',
};

export const DEFAULT_PROFILE = {
  name: 'P.K. Akthar Ahmadhu',
  shortMark: 'PKA',
  roleLine: 'ECE with Data Science Student | AI & Technology Enthusiast | Creative Thinker',
  leadershipDesignation:
    'Student Chair – IEEE Electron Devices Society (IEEE EDS), SRMIST Tiruchirappalli',
  heroHeadingTop: 'ENGINEERING',
  heroHeadingAccent: 'THE FUTURE',
  heroSubheading: 'Electronics. Intelligence. Innovation.',
  heroIntro:
    'Electronics and Communication Engineering student specializing in Data Science at SRM Institute of Science and Technology, Tiruchirappalli—combining Python, AI, embedded systems, and VLSI exploration with IEEE EDS student leadership.',
  email: 'aktharahmadhu@gmail.com',
  phonePrimary: '+91 8489003595',
  phoneSecondary: '+91 9944579156',
  linkedin: 'https://linkedin.com/in/akthar-ahmadhu-2a371637b',
  github: 'https://github.com/aktharahmadhu-wq',
  instagram: '',
  whatsappUrl: '',
  location: 'Tiruchirappalli, Tamil Nadu, India',
};

export const IDENTITY_BADGES = [
  {
    title: 'ECE with Data Science Student',
    subtitle: 'SRMIST Tiruchirappalli • CGPA 9.38',
  },
  {
    title: 'Student Chair – IEEE Electron Devices Society',
    subtitle: 'IEEE EDS, SRMIST Tiruchirappalli',
  },
  {
    title: 'AI & Data Science Enthusiast',
    subtitle: 'Python, SQL, GenAI & Analytics',
  },
  {
    title: 'Embedded Systems & VLSI Career Interests',
    subtitle: 'Hardware, Silicon & Emerging Tech',
  },
];

export const EDUCATION_DATA = {
  degree: 'B.Tech. – Electronics and Communication Engineering',
  specialization: 'Specialization: Data Science',
  institution: 'SRM Institute of Science and Technology, Tiruchirappalli',
  expectedGraduation: '2029',
  cgpa: '9.38',
  summary:
    'Combines core electronics, embedded devices, and networking fundamentals with Python data analytics, SQL engineering, and artificial intelligence.',
  careerInterests: [
    'Data Science & Analytics',
    'Artificial Intelligence',
    'VLSI Engineering',
    'Embedded Systems',
    'Electronics & Communication',
    'Emerging Technologies',
  ],
};

export const UNIVERSE_DOMAINS = [
  {
    id: 'ece',
    code: '01',
    title: 'Electronics & Communication',
    shortLabel: 'ECE Core',
    summary:
      'Foundational study of electronic circuits, communication principles, networking basics, and IEEE Electron Devices Society leadership.',
    skills: ['Digital Electronics', 'Basics of Networking', 'MATLAB Onramp', 'Wireless Power Concepts'],
    relatedProjects: ['Wireless Road Vehicle Charging', 'AI Circuit Doubt Solver'],
    angle: -90,
  },
  {
    id: 'datascience',
    code: '02',
    title: 'Data Science',
    shortLabel: 'Data Science',
    summary:
      'Structured analytical workflows transforming raw financial, retail, and behavioral datasets into interpretable patterns using Python and SQL.',
    skills: ['Python', 'SQL', 'NumPy', 'Pandas', 'Matplotlib', 'Microsoft Excel'],
    relatedProjects: [
      'RedFlag – SQL Fraud Detection',
      'SpendDNA',
      'Sales Operations Analytics',
      'BingePlay Analytics',
    ],
    angle: -18,
  },
  {
    id: 'ai',
    code: '03',
    title: 'Artificial Intelligence',
    shortLabel: 'AI & GenAI',
    summary:
      'Applying machine learning, natural language processing, RAG pipelines, and generative AI prompt engineering to intelligent workflows.',
    skills: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Prompt Engineering', 'AI Tools'],
    relatedProjects: [
      'WhatsApp RAG Automation',
      'NEXORA AI',
      'Fake News Detection using Machine Learning',
      'Student Performance Prediction',
    ],
    angle: 54,
  },
  {
    id: 'embedded',
    code: '04',
    title: 'Embedded Systems',
    shortLabel: 'Embedded',
    summary:
      'Connecting physical sensors and embedded device concepts to solve environmental monitoring and real-world automation problems.',
    skills: ['Embedded Systems', 'Embedded Devices', 'Ultrasonic Sensing'],
    relatedProjects: ['Ultrasonic Rain Gauge & Flood Prevention System'],
    angle: 126,
  },
  {
    id: 'vlsi',
    code: '05',
    title: 'VLSI',
    shortLabel: 'VLSI',
    summary:
      'Active career interest and foundational study in digital logic design and silicon architecture.',
    skills: ['Digital Logic Design', 'Digital Electronics', 'Cadence (learning)'],
    relatedProjects: ['AI Circuit Doubt Solver'],
    angle: 198,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    focusTag: 'Languages',
    description:
      'Core programming and query languages for engineering, analytics, and data workflows.',
    items: ['Python', 'SQL'],
  },
  {
    id: 'datascience',
    title: 'Data Science',
    focusTag: 'Analytics & Modeling',
    description:
      'Data cleaning, exploratory analysis, statistical visualization, and structured SQL pipelines.',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Data Analysis', 'Data Science', 'SQL'],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    focusTag: 'Intelligence',
    description:
      'Supervised classification/regression workflows, neural concepts, RAG systems, and prompt design.',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'Prompt Engineering',
      'AI Tools',
    ],
  },
  {
    id: 'electronics',
    title: 'Electronics',
    focusTag: 'ECE Foundations',
    description:
      'Digital circuit reasoning, networking fundamentals, and hardware-level signal understanding.',
    items: [
      'Digital Electronics',
      'Digital Logic Design',
      'Basics of Networking',
    ],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems',
    focusTag: 'Hardware & Sensing',
    description:
      'Sensor interfacing, ultrasonic sensing systems, and edge prototyping concepts.',
    items: ['Embedded Systems', 'Embedded Devices', 'Ultrasonic Sensing'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    focusTag: 'Workflow & EDA',
    description:
      'Development environments, version control, spreadsheet diagnostics, and scientific tooling.',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'MATLAB',
      'Cadence (learning)',
      'Microsoft Excel',
      'Microsoft PowerPoint',
    ],
  },
];

export const DEFAULT_PROJECTS = [
  {
    id: 'redflag-sql-fraud',
    featured: true,
    title: 'RedFlag – SQL Fraud Detection',
    category: 'Data & SQL',
    description:
      'Pure-SQL fraud-detection engine designed to identify complex financial anomaly patterns across transaction data.',
    problem:
      'High-volume financial transaction tables require deterministic anomaly screening without heavy external ETL overhead.',
    objective:
      'Detect suspicious financial patterns and multi-condition transaction anomalies directly inside SQL.',
    approach:
      'Structured pure-SQL analytical queries, windowing logic, and pattern-flagging rules to surface anomalous transaction clusters.',
    documentedOutcome: '',
    technologies: ['SQL', 'Data Analysis', 'Anomaly Detection'],
    visualType: 'analytics',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'spenddna',
    featured: true,
    title: 'SpendDNA',
    category: 'Data & SQL',
    description:
      'Python analytics project that classifies bank transactions into spending categories and analyzes spending behaviour.',
    problem:
      'Raw bank transaction logs lack structured categorization, making personal spending patterns difficult to interpret.',
    objective:
      'Automate transaction classification and uncover clear category-level behavioural trends.',
    approach:
      'Built a Python + Pandas categorization pipeline paired with Matplotlib visual breakdowns of spending distribution.',
    documentedOutcome: '',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Data Science'],
    visualType: 'analytics',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ultrasonic-flood-prevention',
    featured: true,
    title: 'Ultrasonic Rain Gauge & Flood Prevention System',
    category: 'Electronics & Hardware',
    description:
      'Hardware-oriented project using ultrasonic sensing concepts to detect rising water levels and support early flood-prevention alerts.',
    problem:
      'Sudden water-level rises during heavy rainfall need continuous non-contact measurement for timely preventive action.',
    objective:
      'Design a reliable sensor-based water-level monitoring prototype capable of triggering early flood alerts.',
    approach:
      'Combined ultrasonic distance sensing concepts with microcontroller threshold logic in C/C++ to monitor rising levels.',
    documentedOutcome: '',
    technologies: ['Embedded Systems', 'Microcontrollers', 'Ultrasonic Sensing', 'C / C++'],
    visualType: 'iot',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ai-circuit-doubt-solver',
    featured: true,
    title: 'AI Circuit Doubt Solver',
    category: 'AI & ML',
    description:
      'AI-powered assistant tailored for electronics concepts to analyze circuit questions and provide structured troubleshooting explanations.',
    problem:
      'Electronics students often get stuck debugging circuit concepts without step-by-step guided feedback.',
    objective:
      'Deliver structured, domain-aware explanations for digital and analog circuit questions.',
    approach:
      'Integrated structured prompt engineering and Generative AI reasoning around foundational electronics principles.',
    documentedOutcome: '',
    technologies: ['Python', 'Generative AI', 'Digital Electronics', 'Prompt Engineering'],
    visualType: 'circuit',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'whatsapp-rag-automation',
    featured: true,
    title: 'WhatsApp RAG Automation',
    category: 'AI & ML',
    description:
      'Retrieval-Augmented Generation workflow automating context-grounded intelligent messaging responses over custom knowledge bases.',
    problem:
      'Manual responses over repetitive information repositories scale poorly and risk out-of-context answers.',
    objective:
      'Ground automated messaging responses in curated knowledge documents via Retrieval-Augmented Generation.',
    approach:
      'Designed a Python RAG retrieval pipeline connecting indexed context chunks with automated WhatsApp message handling.',
    documentedOutcome: '',
    technologies: ['Python', 'Generative AI', 'RAG Pipeline', 'Automation'],
    visualType: 'rag',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'nexora-ai',
    featured: true,
    title: 'NEXORA AI',
    category: 'AI & ML',
    description:
      'Next-generation intelligent assistant architecture unifying structured generative AI workflows and modern interactive design.',
    problem:
      'Fragmented AI tools make switching between research, code assistance, and structured workflows cumbersome.',
    objective:
      'Architect a cohesive intelligent assistant interface powered by modern generative AI workflows.',
    approach:
      'Combined modular Python AI orchestration with clean interactive frontend ergonomics.',
    documentedOutcome: '',
    technologies: ['Generative AI', 'Deep Learning', 'Python', 'Modern Web'],
    visualType: 'nexora',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'sales-operations-analytics',
    featured: false,
    title: 'Sales Operations Analytics',
    category: 'Data & SQL',
    description:
      'Excel-based analytics and data-quality diagnostic project evaluating 2,000+ retail transactions.',
    problem:
      'Retail transaction datasets frequently contain inconsistencies that distort operational reporting.',
    objective:
      'Audit data quality and extract actionable sales operations metrics across retail records.',
    approach:
      'Built structured Excel diagnostic checks, pivot summaries, and operational KPI views.',
    documentedOutcome: 'Evaluated 2,000+ retail transactions for data quality and sales diagnostics.',
    technologies: ['Microsoft Excel', 'Data Quality', 'Analytics'],
    visualType: 'analytics',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'bangalore-tech-salary-decoder',
    featured: false,
    title: 'Bangalore Tech Salary Decoder',
    category: 'Data & SQL',
    description:
      'Python analytics project exploring salary patterns in a synthetic dataset of 1,000 technology professionals in Bengaluru.',
    problem:
      'Compensation patterns across roles and experience tiers require structured exploratory segmentation.',
    objective:
      'Analyze and visualize compensation distributions across tech profiles.',
    approach:
      'Used Python, Pandas, and Matplotlib for distribution analysis and role-wise comparisons.',
    documentedOutcome: 'Analyzed a synthetic dataset of 1,000 technology professionals in Bengaluru.',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Data Analysis'],
    visualType: 'analytics',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'student-performance-prediction',
    featured: false,
    title: 'Student Performance Prediction',
    category: 'AI & ML',
    description:
      'Machine learning pipeline modeling academic indicators with feature engineering and visualization to surface outcome patterns.',
    problem:
      'Identifying academic risk factors early is difficult from raw multi-attribute student records alone.',
    objective:
      'Model academic performance trends from structured student indicators.',
    approach:
      'Applied Python data preprocessing, feature exploration, and supervised machine learning models.',
    documentedOutcome: '',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning'],
    visualType: 'analytics',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'fake-news-detection',
    featured: false,
    title: 'Fake News Detection using Machine Learning',
    category: 'AI & ML',
    description:
      'NLP classification workflow using text preprocessing and supervised learning to distinguish factual reporting from misinformation.',
    problem:
      'Distinguishing authentic articles from misleading claims at scale requires automated linguistic pattern analysis.',
    objective:
      'Classify news text using NLP feature extraction and supervised ML.',
    approach:
      'Implemented text cleaning, vectorization, and supervised classification in Python.',
    documentedOutcome: '',
    technologies: ['Python', 'NLP', 'Machine Learning'],
    visualType: 'nlp',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'group-dna-whatsapp',
    featured: false,
    title: 'GROUP-DNA WhatsApp Chat Analysis',
    category: 'Data & SQL',
    description:
      'Python-based analysis system for extracting conversation and activity insights from WhatsApp chat data.',
    problem:
      'Exported group chat histories are unstructured text streams that obscure engagement patterns.',
    objective:
      'Parse raw chat exports into structured activity metrics and visual summaries.',
    approach:
      'Built a Python text parser with Pandas aggregation and Matplotlib activity charts.',
    documentedOutcome: '',
    technologies: ['Python', 'Data Analysis', 'Matplotlib'],
    visualType: 'nlp',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'bingeplay-analytics',
    featured: false,
    title: 'BingePlay Analytics',
    category: 'Data & SQL',
    description:
      'Python and SQL project focused on streaming-platform performance, user behaviour, MRR, content strategy and churn.',
    problem:
      'Streaming platforms need unified analysis linking content engagement to retention and recurring revenue.',
    objective:
      'Analyze user behaviour, MRR, content strategy, and churn drivers using Python and SQL.',
    approach:
      'Combined SQL metric queries with Python behavioural segmentation.',
    documentedOutcome: '',
    technologies: ['Python', 'SQL', 'Data Science'],
    visualType: 'analytics',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'wireless-road-vehicle-charging',
    featured: false,
    title: 'Wireless Road Vehicle Charging',
    category: 'Electronics & Hardware',
    description:
      'Engineering project exploring dynamic wireless power transfer and charging concepts for road vehicles.',
    problem:
      'Stationary EV charging limits continuous transit range and requires frequent downtime.',
    objective:
      'Investigate contactless power transfer principles applied to road vehicle charging.',
    approach:
      'Explored inductive/wireless energy transfer architecture and embedded system considerations.',
    documentedOutcome: '',
    technologies: ['Electronics', 'Embedded Concepts', 'Power Transfer'],
    visualType: 'circuit',
    githubUrl: '',
    demoUrl: '',
  },
];

export const CERTIFICATE_SMART_FILTERS = [
  'All',
  'AI & Machine Learning',
  'Data Science',
  'Programming',
  'Electronics & Engineering',
  'Professional Development',
];

export const CERTIFICATE_CATEGORIES = [
  'All',
  'Technical Certifications',
  'Internship',
  'Achievements & Participation',
  'Additional Credentials',
];

export const DEFAULT_CERTIFICATES = [
  // 1. Technical Certifications (Exact Chronological Order 1–13)
  {
    id: 'cert-tech-01',
    order: 1,
    title: 'MATLAB Onramp',
    organization: 'MathWorks',
    date: 'Oct 25, 2025',
    category: 'Technical Certifications',
    domainTag: 'Electronics & Engineering',
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '/certificates/cert-03.jpg',
  },
  {
    id: 'cert-tech-02',
    order: 2,
    title: 'Introduction to Networking',
    organization: 'NVIDIA',
    date: 'Jan 16, 2026',
    category: 'Technical Certifications',
    domainTag: 'Electronics & Engineering',
    featured: true,
    credentialId: 'CG1C9SL9QNB2',
    credentialUrl: 'https://coursera.org/verify/CG1C9SL9QNB2',
    imageUrl: '/certificates/cert-04.jpg',
  },
  {
    id: 'cert-tech-03',
    order: 3,
    title: 'Python for Data Science & AI: Hands-On Development',
    organization: 'IBM',
    date: 'Jan 26, 2026',
    category: 'Technical Certifications',
    domainTag: 'Data Science',
    featured: true,
    credentialId: 'ES19PLUPL2TG',
    credentialUrl: 'https://coursera.org/verify/ES19PLUPL2TG',
    imageUrl: '/certificates/cert-05.jpg',
  },
  {
    id: 'cert-tech-04',
    order: 4,
    title: 'Introduction to Programming with Python',
    organization: 'GUVI & HCL',
    date: 'Oct 13–17, 2025',
    category: 'Technical Certifications',
    domainTag: 'Programming',
    featured: false,
    credentialId: '61P65ydQVX7e0464u2',
    credentialUrl: '',
    imageUrl: '/certificates/cert-02.jpg',
  },
  {
    id: 'cert-tech-05',
    order: 5,
    title: 'Python Concurrent Programming: Multiprocessing in Python',
    organization: 'Infosys',
    date: 'Nov 13, 2026',
    category: 'Technical Certifications',
    domainTag: 'Programming',
    featured: false,
    credentialId: '',
    credentialUrl: 'https://verify.onwingspan.com',
    imageUrl: '/certificates/cert-22.jpg',
  },
  {
    id: 'cert-tech-06',
    order: 6,
    title: 'Generative AI Foundations: Advanced Generative AI Techniques for IT',
    organization: 'Infosys',
    date: 'Nov 13, 2026',
    category: 'Technical Certifications',
    domainTag: 'AI & Machine Learning',
    featured: true,
    credentialId: '',
    credentialUrl: 'https://verify.onwingspan.com',
    imageUrl: '/certificates/cert-23.jpg',
  },
  {
    id: 'cert-tech-07',
    order: 7,
    title: 'Artificial Intelligence: Types of Artificial Intelligence',
    organization: 'Infosys',
    date: 'Nov 12, 2026',
    category: 'Technical Certifications',
    domainTag: 'AI & Machine Learning',
    featured: false,
    credentialId: '',
    credentialUrl: 'https://verify.onwingspan.com',
    imageUrl: '/certificates/cert-24.jpg',
  },
  {
    id: 'cert-tech-08',
    order: 8,
    title: 'Getting Started with Java: The Fundamentals of Java Programming',
    organization: 'Infosys',
    date: 'Nov 13, 2026',
    category: 'Technical Certifications',
    domainTag: 'Programming',
    featured: false,
    credentialId: '',
    credentialUrl: 'https://verify.onwingspan.com',
    imageUrl: '/certificates/cert-20.jpg',
  },
  {
    id: 'cert-tech-09',
    order: 9,
    title: 'C++ Updates',
    organization: 'Infosys',
    date: 'Nov 13, 2026',
    category: 'Technical Certifications',
    domainTag: 'Programming',
    featured: false,
    credentialId: '',
    credentialUrl: 'https://verify.onwingspan.com',
    imageUrl: '/certificates/cert-21.jpg',
  },
  {
    id: 'cert-tech-10',
    order: 10,
    title: 'AI Tools & Claude Workshop',
    organization: 'be10x',
    date: 'May 24, 2026',
    category: 'Technical Certifications',
    domainTag: 'AI & Machine Learning',
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '/certificates/cert-11.jpg',
  },
  {
    id: 'cert-tech-11',
    order: 11,
    title: 'Start Writing Prompts Like a Pro',
    organization: 'Google',
    date: 'Jan 31, 2026',
    category: 'Technical Certifications',
    domainTag: 'AI & Machine Learning',
    featured: false,
    credentialId: 'I51TVR59J6RW',
    credentialUrl: 'https://coursera.org/verify/I51TVR59J6RW',
    imageUrl: '/certificates/cert-06.jpg',
  },
  {
    id: 'cert-tech-12',
    order: 12,
    title: 'Design Prompts for Everyday Work Tasks',
    organization: 'Google',
    date: 'Feb 8, 2026',
    category: 'Technical Certifications',
    domainTag: 'AI & Machine Learning',
    featured: false,
    credentialId: '3IOBKSMG0KZG',
    credentialUrl: 'https://coursera.org/verify/3IOBKSMG0KZG',
    imageUrl: '/certificates/cert-07.jpg',
  },
  {
    id: 'cert-tech-13',
    order: 13,
    title: 'Business Communications',
    organization: 'HP LIFE',
    date: 'Sep 19, 2025',
    category: 'Technical Certifications',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: '3e8e4541-a2db-48f6-976e-b71847eae884',
    credentialUrl: '',
    imageUrl: '/certificates/cert-01.jpg',
  },

  // 2. Internship Subsection
  {
    id: 'cert-intern-01',
    order: 14,
    title: 'Data Science Internship',
    organization: 'Unlox & Finsentsis',
    date: 'Nov 15, 2026',
    category: 'Internship',
    domainTag: 'Data Science',
    featured: true,
    credentialId: 'UNXDS-INT-2654',
    credentialUrl: '',
    imageUrl: '/certificates/cert-19.jpg',
  },

  // 3. Achievements & Participation Subsection
  {
    id: 'cert-ach-01',
    order: 15,
    title: 'Adobe University Hackathon',
    organization: 'Adobe',
    date: 'Aug 9, 2026',
    category: 'Achievements & Participation',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '/certificates/cert-13.jpg',
  },
  {
    id: 'cert-ach-02',
    order: 16,
    title: 'Data Wars of YUVA',
    organization: 'SRMIST',
    date: '2026',
    category: 'Achievements & Participation',
    domainTag: 'Data Science',
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '/certificates/cert-17.jpg',
  },
  {
    id: 'cert-ach-03',
    order: 17,
    title: 'Leadership Skill Assessment',
    organization: 'LearnTube',
    date: 'Feb 18, 2026',
    category: 'Achievements & Participation',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: 'DJA-B-1-2117320-0',
    credentialUrl: '',
    imageUrl: '/certificates/cert-08.jpg',
  },
  {
    id: 'cert-ach-04',
    order: 18,
    title: 'SVEEP 2026',
    organization: 'Election Commission of India',
    date: '2026',
    category: 'Achievements & Participation',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '/certificates/cert-10.jpg',
  },
  {
    id: 'cert-ach-05',
    order: 19,
    title: "TERRANOVA '26",
    organization: 'SRMIST',
    date: '2026',
    category: 'Achievements & Participation',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '/certificates/cert-12.jpg',
  },

  // Additional Verified Credentials from Uploaded PDF (Accounted for without duplication)
  {
    id: 'cert-extra-01',
    order: 20,
    title: 'Job Bridge Program – Data Science (Unlox Edge Certification)',
    organization: 'Unlox | DPIIT | Skill India',
    date: 'Oct 14, 2026',
    category: 'Additional Credentials',
    domainTag: 'Data Science',
    featured: false,
    credentialId: 'UNXDS-2026-5386',
    credentialUrl: '',
    imageUrl: '/certificates/cert-18.jpg',
  },
  {
    id: 'cert-extra-02',
    order: 21,
    title: 'Overcoming Challenges in Self and Society',
    organization: 'University of Colorado (Coursera)',
    date: 'Oct 12, 2026',
    category: 'Additional Credentials',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: 'H835EGW4HU61',
    credentialUrl: 'https://coursera.org/verify/H835EGW4HU61',
    imageUrl: '/certificates/cert-14.jpg',
  },
  {
    id: 'cert-extra-03',
    order: 22,
    title: 'Business for Good: Fundamentals of Corporate Responsibility',
    organization: 'London Business School (Coursera)',
    date: 'Oct 12, 2026',
    category: 'Additional Credentials',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: '6WU77M4CSDR0',
    credentialUrl: 'https://coursera.org/verify/6WU77M4CSDR0',
    imageUrl: '/certificates/cert-15.jpg',
  },
  {
    id: 'cert-extra-04',
    order: 23,
    title: 'Strategies for Planned Social Change with Jagdish Sheth',
    organization: 'Kennesaw State University (Coursera)',
    date: 'Oct 17, 2026',
    category: 'Additional Credentials',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: 'WDC03P3ZJIUH',
    credentialUrl: 'https://coursera.org/verify/WDC03P3ZJIUH',
    imageUrl: '/certificates/cert-16.jpg',
  },
  {
    id: 'cert-extra-05',
    order: 24,
    title: 'The Quiet Power Quiz (#SheIsOnTheRise)',
    organization: 'Mahindra Rise / Breath Beings',
    date: '2026',
    category: 'Additional Credentials',
    domainTag: 'Professional Development',
    featured: false,
    credentialId: '',
    credentialUrl: '',
    imageUrl: '/certificates/cert-09.jpg',
  },
];

export const DEFAULT_EXPERIENCE = [
  {
    id: 'exp-education',
    period: '2025 – 2029 (Expected)',
    title: 'B.Tech. Electronics & Communication Engineering (Data Science)',
    subtitle: 'SRM Institute of Science and Technology, Tiruchirappalli • CGPA 9.38',
    description:
      'Pursuing undergraduate studies uniting electronics, embedded systems, and networking fundamentals with Python data analytics, SQL, and AI.',
    tags: ['ECE', 'Data Science', 'CGPA 9.38', 'SRMIST'],
  },
  {
    id: 'exp-unlox',
    period: 'Ongoing • Internship',
    title: 'Data Science Intern',
    subtitle: 'Unlox | Job Bridge & Finsentsis',
    description:
      'Developing practical data-science skills through project-oriented work and analytics, applying Python and data-analysis concepts to real-world problem solving.',
    tags: ['Python', 'Data Science', 'Analytics', 'UNXDS-INT-2654'],
  },
  {
    id: 'exp-ieee-eds',
    period: 'Leadership Role',
    title: 'Student Chair | IEEE Electron Devices Society (IEEE EDS)',
    subtitle: 'SRMIST Tiruchirappalli',
    description:
      'Serving as Student Chair of IEEE Electron Devices Society, contributing to student engagement, technical awareness, professional development and opportunities in the electron devices domain.',
    tags: ['IEEE EDS', 'Student Chair', 'Electron Devices'],
  },
  {
    id: 'exp-projects-dev',
    period: 'Technical Development',
    title: 'SQL, Python Analytics, AI & Embedded Systems Builds',
    subtitle: 'Applied Engineering Portfolio',
    description:
      'Built RedFlag – SQL Fraud Detection, SpendDNA, Ultrasonic Rain Gauge & Flood Prevention System, Sales Operations Analytics (2,000+ transactions), AI Circuit Doubt Solver, and WhatsApp RAG Automation.',
    tags: ['SQL', 'Python', 'Embedded', 'Generative AI'],
  },
  {
    id: 'exp-instalation',
    period: 'Completed • Outreach',
    title: 'Student Ambassador',
    subtitle: 'Instalation',
    description:
      'Supported student and community engagement and communication activities across campus initiatives.',
    tags: ['Student Outreach', 'Communication', 'Leadership'],
  },
];

export const IEEE_LEADERSHIP = {
  organization: 'IEEE Electron Devices Society (IEEE EDS)',
  position: 'Student Chair',
  institution: 'SRM Institute of Science and Technology, Tiruchirappalli',
  description:
    'Serving as Student Chair of IEEE Electron Devices Society, contributing to student engagement, technical awareness, professional development and opportunities in the electron devices domain.',
  verifiedActivities: [
    {
      title: 'IEEE Member & IEEE EDS Student Chair',
      detail: 'SRM Institute of Science and Technology, Tiruchirappalli',
    },
    {
      title: 'Adobe University Hackathon',
      detail: 'Participant (Aug 2026)',
    },
    {
      title: 'VORTEX – NIT Symposium',
      detail: 'Technical Symposium Participant',
    },
    {
      title: 'BE10X AI Tools & Claude Workshop',
      detail: 'Completed Workshop (May 2026)',
    },
    {
      title: 'Maryam Workshop & Technical Sessions',
      detail: 'Workshop Participant',
    },
    {
      title: "TerraNova '26 & Data Wars of YUVA",
      detail: 'SRMIST Sustainability & Data Analytics Events',
    },
    {
      title: 'SVEEP 2026 Voters Awareness Programme',
      detail: 'Election Commission of India, Ranipet District',
    },
  ],
};

export const ACHIEVEMENTS_LIST = [
  {
    title: 'Academic Excellence — CGPA 9.38',
    category: 'Academic Record',
    detail:
      'Maintaining a 9.38 CGPA in B.Tech. Electronics and Communication Engineering (Specialization: Data Science) at SRMIST Tiruchirappalli.',
  },
  {
    title: 'Student Chair — IEEE Electron Devices Society',
    category: 'IEEE Leadership',
    detail:
      'Appointed Student Chair of IEEE EDS at SRMIST Tiruchirappalli, driving student engagement and technical awareness in electron devices.',
  },
  {
    title: 'Unlox Data Science Internship & Job Bridge Certification',
    category: 'Industry & Applied Training',
    detail:
      'Completed Unlox Edge Certification in Data Science (#UNXDS-2026-5386) and Data Science Internship with Finsentsis (#UNXDS-INT-2654).',
  },
  {
    title: '24 Verified Industry & Technical Certifications',
    category: 'Continuous Learning',
    detail:
      'Completed verified credentials across NVIDIA, IBM, Google, MathWorks, Infosys Springboard, GUVI/HCL, HP LIFE, and university partners.',
  },
  {
    title: 'Hackathons, Symposiums & National Initiatives',
    category: 'Competitions & Outreach',
    detail:
      "Participated in Adobe University Hackathon, VORTEX – NIT Symposium, Data Wars of YUVA (Team Copy Paste), TerraNova '26, and SVEEP 2026.",
  },
  {
    title: 'Student Ambassador — Instalation',
    category: 'Community Outreach',
    detail:
      'Supported student community engagement, outreach, and communication programs.',
  },
];
