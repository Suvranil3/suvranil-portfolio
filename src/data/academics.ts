export interface AcademicMilestone {
  year: string;
  degree: string;
  specialization: string;
  institution: string;
  status: string;
  description: string;
  keySubjects: {
    category: string;
    courses: string[];
  }[];
  focusAreas: string[];
  certifications?: { title: string; issuer: string; year: string }[];
}

export const academicData: AcademicMilestone = {
  year: '2023 — Present',
  degree: 'Bachelor of Technology (B.Tech)',
  specialization: 'Computer Science and Engineering (AI & Machine Learning)',
  institution: 'University Engineering Program',
  status: 'Undergraduate Senior',
  description: 'Rigorous computer science curriculum emphasizing core mathematical foundations, distributed systems, algorithm complexity, computer vision, and deep learning architectures.',
  keySubjects: [
    {
      category: 'Core Computer Science',
      courses: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (Java/C++)',
        'Database Management Systems (DBMS)',
        'Operating Systems & Concurrency',
        'Computer Networks & Protocols',
        'Software Engineering Methodologies'
      ]
    },
    {
      category: 'AI & Machine Learning Specialization',
      courses: [
        'Artificial Intelligence Principles',
        'Statistical Machine Learning',
        'Deep Learning & Neural Architectures',
        'Computer Vision & Image Processing',
        'Natural Language Processing Fundamentals',
        'Pattern Recognition & Data Mining'
      ]
    },
    {
      category: 'Systems & Security',
      courses: [
        'Cryptography & Network Security',
        'Cloud Computing Architecture',
        'Cybersecurity Fundamentals',
        'Compiler Design Principles'
      ]
    }
  ],
  focusAreas: [
    'Deep Convolutional Neural Networks for Biomedical Imagery',
    'High-Throughput Full-Stack Web Applications',
    'Agentic AI Coding Workflows & Automation',
    'Relational Schema Optimization & Database Design'
  ],
  certifications: [
    { title: 'Deep Learning & Neural Networks', issuer: 'DeepLearning.AI / Coursera', year: '2023' },
    { title: 'Machine Learning Specialization', issuer: 'Stanford Online', year: '2023' },
    { title: 'Full Stack Software Engineering', issuer: 'Meta Professional Cert', year: '2024' },
    { title: 'Cloud Fundamentals & Architecture', issuer: 'AWS Academy', year: '2024' }
  ]
};
