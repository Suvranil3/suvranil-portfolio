export interface SkillCategory {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  accentColor: string;
  skills: {
    name: string;
    level: 'Core' | 'Advanced' | 'Proficient';
    highlight?: boolean;
    tag?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming & Languages',
    shortName: 'Languages',
    icon: 'code',
    description: 'Strong foundation in systems, typed, and scripting languages with emphasis on memory safety, algorithms, and clean design patterns.',
    accentColor: '#38bdf8',
    skills: [
      { name: 'Python', level: 'Advanced', highlight: true, tag: 'AI/ML & Backend' },
      { name: 'Java', level: 'Advanced', highlight: true, tag: 'OOP & Systems' },
      { name: 'TypeScript', level: 'Advanced', highlight: true, tag: 'Full-Stack' },
      { name: 'JavaScript', level: 'Advanced', tag: 'Modern ESNext' },
      { name: 'C / C++', level: 'Core', highlight: true, tag: 'DSA & Memory' },
      { name: 'Rust', level: 'Proficient', tag: 'Systems & Safety' },
      { name: 'SQL', level: 'Advanced', highlight: true, tag: 'Query Optimization' },
      { name: 'HTML5 / Modern CSS', level: 'Advanced', tag: 'Semantic & Responsive' }
    ]
  },
  {
    id: 'ai-ml',
    name: 'AI, Machine Learning & Vision',
    shortName: 'AI / ML',
    icon: 'brain-circuit',
    description: 'Deep neural network design, computer vision pipelines, feature engineering, and statistical learning algorithms.',
    accentColor: '#818cf8',
    skills: [
      { name: 'Deep Learning (CNNs)', level: 'Advanced', highlight: true, tag: 'Vision & Classification' },
      { name: 'TensorFlow & Keras', level: 'Advanced', highlight: true, tag: 'Model Architecture' },
      { name: 'Computer Vision (OpenCV)', level: 'Advanced', highlight: true, tag: 'Image Transforms' },
      { name: 'Scikit-learn', level: 'Advanced', tag: 'Classical ML' },
      { name: 'NumPy & Pandas', level: 'Advanced', tag: 'Matrix & Data Ops' },
      { name: 'Data Preprocessing & Augmentation', level: 'Advanced', tag: 'Pipeline Engineering' },
      { name: 'Model Evaluation & Metrics', level: 'Advanced', tag: 'Precision / Recall / AUC' },
      { name: 'Google Colab & Jupyter', level: 'Advanced', tag: 'Experimentation' }
    ]
  },
  {
    id: 'software-eng',
    name: 'Software Engineering & Architecture',
    shortName: 'Engineering',
    icon: 'layers',
    description: 'Production-ready backend services, RESTful API contracts, atomic database design, and architectural scalability.',
    accentColor: '#34d399',
    skills: [
      { name: 'Backend Development', level: 'Advanced', highlight: true, tag: 'Node / Express / Spring' },
      { name: 'RESTful API Design', level: 'Advanced', highlight: true, tag: 'Standard Contracts' },
      { name: 'Authentication & JWT', level: 'Advanced', highlight: true, tag: 'RBAC & Security' },
      { name: 'System Architecture', level: 'Core', highlight: true, tag: 'Microservices & Modularity' },
      { name: 'Database Normalization', level: 'Advanced', tag: '3NF & Indexing' },
      { name: 'Git & Version Control', level: 'Advanced', tag: 'Workflows & CI' },
      { name: 'Object-Oriented Design', level: 'Advanced', tag: 'SOLID & Patterns' }
    ]
  },
  {
    id: 'databases',
    name: 'Databases & Data Storage',
    shortName: 'Databases',
    icon: 'database',
    description: 'Relational schemas, NoSQL document stores, caching layers, and high-integrity data modeling.',
    accentColor: '#f59e0b',
    skills: [
      { name: 'PostgreSQL', level: 'Advanced', highlight: true, tag: 'ACID & Relational' },
      { name: 'MySQL', level: 'Advanced', highlight: true, tag: 'Transactions & Triggers' },
      { name: 'MongoDB', level: 'Advanced', tag: 'Document Modeling' },
      { name: 'Supabase', level: 'Proficient', tag: 'Postgres & BaaS' },
      { name: 'Redis', level: 'Proficient', tag: 'In-Memory Cache' }
    ]
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & Infrastructure',
    shortName: 'Cloud',
    icon: 'cloud',
    description: 'Cloud hosting, containerization basics, automated deployments, and scalable infrastructure.',
    accentColor: '#06b6d4',
    skills: [
      { name: 'AWS (EC2, S3, IAM)', level: 'Proficient', highlight: true, tag: 'Cloud Compute' },
      { name: 'Docker Containers', level: 'Proficient', tag: 'Environment Isolation' },
      { name: 'CI/CD Pipelines', level: 'Proficient', tag: 'GitHub Actions' },
      { name: 'Vercel / Netlify Deployments', level: 'Advanced', tag: 'Edge Delivery' },
      { name: 'Linux / Shell Scripting', level: 'Advanced', tag: 'Server Management' }
    ]
  },
  {
    id: 'ai-orchestration',
    name: 'AI Engineering & Orchestration',
    shortName: 'AI Engineering',
    icon: 'sparkles',
    description: 'Leveraging AI as an engineering multiplier: multi-agent pipelines, automated testing, agentic tooling, and rapid prototyping.',
    accentColor: '#f472b6',
    skills: [
      { name: 'AI-Assisted Development', level: 'Advanced', highlight: true, tag: 'Workflow Multiplier' },
      { name: 'AI Coding Agents', level: 'Advanced', highlight: true, tag: 'Antigravity / Cursor' },
      { name: 'Prompt-Driven Architecture', level: 'Advanced', tag: 'Spec Decomposition' },
      { name: 'Multi-Tool Workflows', level: 'Advanced', tag: 'MCP & Extensions' },
      { name: 'Automated Test Generation', level: 'Advanced', tag: 'Quality Assurance' },
      { name: 'Rapid Prototyping', level: 'Advanced', tag: 'Zero to Production' }
    ]
  }
];

export const constellationRelationships = [
  { from: 'programming', to: 'ai-ml', label: 'Python & Matrices' },
  { from: 'programming', to: 'software-eng', label: 'Types & Patterns' },
  { from: 'software-eng', to: 'databases', label: 'ORM & Query Layer' },
  { from: 'software-eng', to: 'cloud-devops', label: 'Containerization & CI' },
  { from: 'ai-ml', to: 'ai-orchestration', label: 'Model Capabilities' },
  { from: 'ai-orchestration', to: 'software-eng', label: 'Velocity Multiplier' }
];
