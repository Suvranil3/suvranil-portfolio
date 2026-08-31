export interface TimelineEvent {
  period: string;
  role: string;
  organization: string;
  badge: string;
  type: 'hackathon' | 'engineering' | 'academic' | 'ai';
  summary: string;
  bullets: string[];
  technologies: string[];
  link?: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    period: '2024',
    role: 'Lead Architect & Full-Stack Engineer',
    organization: 'National Hackathon Series — FIFA World Cup Hub',
    badge: 'Hackathon Sprint',
    type: 'hackathon',
    summary: 'Spearheaded the design and rapid engineering of a high-throughput tournament bracket and match management system under tight 36-hour sprint constraints.',
    bullets: [
      'Architected normalized 3NF database schema handling real-time match events, player stats, and group standings.',
      'Implemented constraint-satisfaction scheduling algorithms eliminating venue and rest-day conflicts.',
      'Constructed clean reactive administrative portal for live referee match updates.'
    ],
    technologies: ['Java', 'Python', 'SQL', 'REST APIs', 'Spring', 'Git']
  },
  {
    period: '2023 — 2024',
    role: 'Computer Vision & AI Researcher',
    organization: 'Deep Learning Pulmonary Imagery Lab (Lung AI)',
    badge: 'Research Project',
    type: 'ai',
    summary: 'Engineered a custom deep convolutional neural network for automated thoracic lesion classification from volumetric CT slices.',
    bullets: [
      'Developed automated DICOM preprocessing and CLAHE histogram equalization pipeline.',
      'Achieved 96.4% test accuracy using multi-scale residual convolution blocks with class-weighted loss.',
      'Visualized internal feature maps and activations to verify spatial feature localization.'
    ],
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'CNN']
  },
  {
    period: '2023',
    role: 'Backend & Systems Engineer',
    organization: 'RentIQ — Asset Lifecycle & Escrow Platform',
    badge: 'Production Build',
    type: 'engineering',
    summary: 'Engineered an 8-stage rental lifecycle engine automating reservations, quotations, invoicing, escrow, and returns.',
    bullets: [
      'Constructed atomic database reservation locks preventing double-booking across overlapping lease windows.',
      'Implemented automated invoice generation and security deposit escrow reconciliation logic.',
      'Designed role-based access control with secure JWT authentication and audit trails.'
    ],
    technologies: ['TypeScript', 'Node.js', 'Express', 'MongoDB / PostgreSQL', 'REST APIs']
  },
  {
    period: '2022 — Present',
    role: 'AI-Assisted Software Engineering Pioneer',
    organization: 'Autonomous Agents & Multi-Tool Engineering Lab',
    badge: 'Continuous Workflow',
    type: 'ai',
    summary: 'Pioneered advanced agentic workflows integrating modern coding agents, MCP tool pipelines, and prompt-driven architecture.',
    bullets: [
      'Leveraged AI orchestrations to compress prototyping cycles by 5x while maintaining strict engineering rigor.',
      'Constructed multi-stage verification loops combining automated testing, linting, and design reviews.',
      'Championed the philosophy: "AI accelerates the workflow. Engineering judgment controls it."'
    ],
    technologies: ['Antigravity', 'Cursor', 'TypeScript', 'Python', 'Docker', 'Git']
  }
];

export const engineeringPrinciples = [
  {
    number: '01',
    title: 'Cinematic Outside. Engineering Inside.',
    description: 'A striking interface invites the visitor in, but rigorous data structures, atomic state management, and clean architecture keep the system standing.'
  },
  {
    number: '02',
    title: 'AI Multiplier, Not a Crutch.',
    description: 'AI accelerates synthesis, drafting, and rapid prototyping. Engineering judgment, mathematical verification, and system intuition govern the production code.'
  },
  {
    number: '03',
    title: 'The Simplest Architecture That Holds.',
    description: 'Favor the standard library, composable components, and native platform features over speculative abstractions and fragile dependency bloat (Ponytail).'
  },
  {
    number: '04',
    title: 'Constant Iteration & The Endless Horizon.',
    description: 'Software is never truly finished. The discipline of testing, breaking, refactoring, and shipping drives continuous mastery.'
  }
];
