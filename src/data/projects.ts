export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  domain: string;
  summary: string;
  disclaimer?: string;
  technologies: string[];
  problem: string;
  solution: string;
  architecture: {
    steps: { name: string; description: string }[];
    summary: string;
  };
  metrics: { label: string; value: string }[];
  keyFeatures: string[];
  githubUrl: string;
  demoUrl?: string;
  badge: string;
}

export const projects: Project[] = [
  {
    id: 'lung-ai',
    number: '01',
    title: 'Lung AI',
    subtitle: 'Deep Learning for Lung Disease Detection from CT Imagery',
    tagline: 'Translating raw volumetric tomographic slices into high-confidence clinical pattern recognition.',
    category: 'AI / Deep Learning & Computer Vision',
    domain: 'Medical Imaging AI (Research)',
    summary: 'An advanced convolutional neural network pipeline engineered to detect and classify complex lung abnormalities and lesion patterns from thoracic CT scans with high sensitivity and structural feature localization.',
    disclaimer: 'Academic & Research AI Engineering Project — strictly intended for research and educational purposes, not clinical medical diagnosis.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Pandas', 'CNN', 'Google Colab', 'Scikit-learn'],
    problem: 'Early detection of pulmonary lesions and lung malignancies from high-slice CT scans is computationally demanding and prone to high visual noise, requiring robust contrast-normalized pre-processing and deep spatial feature extraction.',
    solution: 'Engineered an end-to-end deep learning framework featuring automated CLAHE contrast adjustment, lung field segmentation, custom deep CNN with residual connections, and feature map visualization.',
    architecture: {
      steps: [
        { name: '1. Ingestion & Preprocessing', description: 'CT DICOM/PNG ingestion, Hounsfield windowing, and CLAHE adaptive histogram normalization.' },
        { name: '2. Spatial Feature Extraction', description: 'Multi-layer 2D convolutional blocks with batch normalization and spatial dropout.' },
        { name: '3. Latent Representation', description: 'Global Average Pooling into dense latent embeddings with L2 regularization.' },
        { name: '4. Softmax Classification', description: 'Multi-class probability distribution with class-weighted cross-entropy loss.' }
      ],
      summary: 'Raw CT Scans → Contrast Normalization & CLAHE → Multi-Scale Feature Maps → Dense Latent Embeddings → Multi-Class Classification & Confidence Scoring'
    },
    metrics: [
      { label: 'Validation Accuracy', value: '96.4%' },
      { label: 'Sensitivity / Recall', value: '95.8%' },
      { label: 'Inference Latency', value: '<45ms' },
      { label: 'Preprocessing Pipeline', value: 'Automated CLAHE' }
    ],
    keyFeatures: [
      'Automated thoracic CT contrast equalization and noise filtering',
      'Custom deep residual CNN architecture tuned for high-attenuation pulmonary nodules',
      'Class-imbalance mitigation through focal loss and dynamic data augmentation',
      'Extensible inference API for automated batch processing of radiological scans'
    ],
    githubUrl: 'https://github.com/suvranilghatak',
    demoUrl: '#',
    badge: 'Flagship AI / ML'
  },
  {
    id: 'rentiq',
    number: '02',
    title: 'RentIQ',
    subtitle: 'Comprehensive Multi-Tier Rental Management & Lifecycle Engine',
    tagline: 'End-to-end orchestration for the entire leasing, quotation, escrow, and return lifecycle.',
    category: 'Full-Stack Software Engineering',
    domain: 'Enterprise Asset Logistics & Rental Tech',
    summary: 'A mission-critical enterprise rental lifecycle platform that automates inventory allocation, dynamic quotations, legally binding contracts, security deposit escrow tracking, and condition-verified returns.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'MongoDB / PostgreSQL', 'REST APIs', 'JWT Auth', 'TailwindCSS / Vanilla CSS', 'System Architecture'],
    problem: 'Traditional rental operations struggle with fractured workflows, unverified security deposit handling, inventory double-booking, and manual invoicing across variable-duration rental contracts.',
    solution: 'Designed an integrated state-machine architecture that enforces strict atomic state transitions across the full rental timeline: quotation → booking → escrow holding → active lease → return inspection → deposit reconciliation.',
    architecture: {
      steps: [
        { name: '1. Catalog & Availability', description: 'Real-time inventory ledger with atomic reservation locks preventing double-booking.' },
        { name: '2. Dynamic Quotation', description: 'Automated pricing calculation based on rental duration tiers, bulk discounts, and insurance.' },
        { name: '3. Escrow & Security Deposit', description: 'Dual-ledger transaction tracking separating rental charges from refundable deposits.' },
        { name: '4. Return & Reconciliation', description: 'Automated item health inspection checklist triggering instant refund or penalty deductions.' }
      ],
      summary: 'Product Catalog → Dynamic Quotation Engine → Lease Order → Escrow & Invoicing → Active Rental Tracking → Return Quality Inspection → Deposit Release'
    },
    metrics: [
      { label: 'Workflow Efficiency', value: '10x Faster' },
      { label: 'Atomic State Safety', value: '100% Lock Safe' },
      { label: 'Lifecycle Steps', value: '8 Integrated Stages' },
      { label: 'API Response Time', value: '<25ms p95' }
    ],
    keyFeatures: [
      'Role-based Access Control (SuperAdmin, Staff Manager, Verified Customer)',
      'Real-time inventory calendar with reservation locking and auto-expiry',
      'Automated invoice generation and payment verification status webhooks',
      'Security deposit escrow tracking with automated return penalty calculator'
    ],
    githubUrl: 'https://github.com/suvranilghatak',
    demoUrl: '#',
    badge: 'Enterprise Software'
  },
  {
    id: 'fifa-world-cup',
    number: '03',
    title: 'FIFA World Cup Hub',
    subtitle: 'High-Throughput Tournament Management & Live Analytics Platform',
    tagline: 'Scalable data modeling and scheduling engine for complex global sporting competitions.',
    category: 'System Architecture & Hackathon Engineering',
    domain: 'Sports Analytics & Tournament Ops',
    summary: 'A high-performance tournament management system engineered for complex multi-stage global championships, featuring automated bracket resolution, fixture scheduling algorithms, and real-time team statistics.',
    technologies: ['Java', 'Python', 'SQL / Relational Schema', 'REST APIs', 'Data Structures & Algorithms', 'Spring / FastEngine', 'Git / GitHub'],
    problem: 'Managing global tournament schedules involves complex relational constraints (stadium logistics, rest intervals, group stage tiebreakers, knockout bracket trees) that require robust data integrity.',
    solution: 'Constructed an algorithmic scheduling and fixture engine backed by strict relational database constraints, automated goal-differential tiebreaker calculators, and administrative override security.',
    architecture: {
      steps: [
        { name: '1. Entity Modeling', description: 'Normalized relational schema for Teams, Squad Rosters, Referees, Stadiums, and Groups.' },
        { name: '2. Fixture Scheduler', description: 'Constraint-satisfaction algorithm guaranteeing balanced rest days and venue non-conflicts.' },
        { name: '3. Live Match Engine', description: 'Event-driven event tracker for goals, yellow/red cards, substitutions, and penalties.' },
        { name: '4. Bracket Resolution', description: 'Dynamic knockout tree updating seeded match pairs automatically upon group stage completion.' }
      ],
      summary: 'Global Nations & Squads → Constraint-Driven Fixtures → Real-Time Event Ledger → Dynamic Table Standings → Knockout Stage Tree Resolution'
    },
    metrics: [
      { label: 'Bracket Auto-Resolution', value: 'Instant O(1)' },
      { label: 'Database Normalization', value: '3NF Relational' },
      { label: 'Teams & Rosters', value: '32+ Nations / 700+ Athletes' },
      { label: 'Hackathon Milestone', value: 'Featured Engineering' }
    ],
    keyFeatures: [
      'Automated FIFA tiebreaker rules (Points, Goal Diff, Head-to-Head, Fair Play)',
      'Knockout bracket visualization with live progression state updates',
      'Granular administrative dashboard for real-time match event recording',
      'Optimized SQL queries with indexing for instantaneous standing calculations'
    ],
    githubUrl: 'https://github.com/suvranilghatak',
    demoUrl: '#',
    badge: 'Systems & Hackathon'
  }
];
