export const PROFILE = {
  name: 'MULLURI LAKSHMI GANESH',
  shortName: 'M. L. Ganesh',
  headline: 'Building thoughtful software. Exploring intelligent systems.',
  intro:
    "I'm a Computer Science and Engineering student interested in full-stack development, artificial intelligence, and building technology that solves meaningful problems.",
  email: 'mullurilakshmiganesh@gmail.com',
  github: 'https://github.com/Lakshmi-Ganesh-Mulluri',
  linkedin: 'https://www.linkedin.com/in/mulluri-lakshmi-ganesh',
  leetcode: 'https://leetcode.com/u/mullurilakshmiganesh',
  codechef: 'https://www.codechef.com/users/mulluriganesh',
};

export const SKILL_CATEGORIES = [
  {
    category: 'Programming',
    items: ['Python'],
  },
  {
    category: 'Frontend',
    items: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js'],
  },
  {
    category: 'Database',
    items: ['MongoDB'],
  },
  {
    category: 'AI & Machine Learning',
    items: ['NumPy', 'Pandas', 'Prompt Engineering'],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    category: 'Core Concepts',
    items: ['DBMS', 'Data Structures & Algorithms'],
  },
];

export const PROJECTS = [
  {
    id: 'careerpathai',
    number: '01',
    title: 'CareerPathAI',
    subtitle: 'AI-Powered Career Guidance Platform',
    problem:
      'Students and early-career professionals often struggle to map their current technical skills and academic background to realistic career trajectories.',
    solution:
      'Built an end-to-end web platform that evaluates user skill profiles and academic inputs through trained machine learning models to surface personalized career recommendations and skill-gap insights.',
    contribution:
      'Designed the React.js dashboard, built the Node.js/Express.js API layer with MongoDB persistence, and integrated the Python Flask microservice serving Random Forest, Logistic Regression, Linear Regression, and SVM models.',
    highlights: [
      'Machine learning-based career prediction',
      'Random Forest, Logistic Regression, Linear Regression, and SVM',
      'Backend integration of machine learning models via Python Flask',
      'Personalized career recommendations & skill analysis dashboards',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python Flask'],
    githubUrl: 'https://github.com/Lakshmi-Ganesh-Mulluri',
    visualType: 'careerpath',
  },
  {
    id: 'medicare-plus',
    number: '02',
    title: 'MediCare+',
    subtitle: 'Hospital Management System',
    problem:
      'Clinical workflows across reception, doctors, pharmacy, and billing frequently suffer from fragmented records and manual scheduling bottlenecks.',
    solution:
      'Engineered a unified, role-based hospital management platform that streamlines patient onboarding, appointment scheduling, medical records, and billing into one cohesive system.',
    contribution:
      'Architected the full-stack MERN application with dedicated role-specific interfaces for administrators, doctors, and patients, alongside structured MongoDB schemas for records and pharmacy inventory.',
    highlights: [
      'Patient and doctor management',
      'Appointment scheduling & medical record management',
      'Integrated billing and pharmacy modules',
      'Role-specific interfaces for doctors, patients, and administrators',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/Lakshmi-Ganesh-Mulluri',
    visualType: 'medicare',
  },
  {
    id: 'brain-tumor-segmentation',
    number: '03',
    title: '3D Brain Tumor Segmentation',
    subtitle: 'Multi-Modal MRI Research Project',
    status: 'In Development',
    problem:
      'Accurate volumetric delineation of brain tumors from multi-modal MRI scans requires preserving fine spatial topology while handling intensity variations across modalities.',
    solution:
      'Developing a NetTree-based topological merging pipeline that combines multi-modal MRI preprocessing with supervoxel segmentation and topology-aware region merging.',
    contribution:
      'Implementing the preprocessing pipeline, supervoxel generation, topological region merging logic, and quantitative evaluation using Dice Score, HD95, Precision, and Recall alongside 3D volumetric visualization.',
    highlights: [
      'NetTree-based topological merging approach',
      'Multi-modal MRI preprocessing & supervoxel segmentation',
      'Evaluation via Dice Score, HD95, Precision, and Recall',
      '3D visualization and volumetric analysis',
    ],
    stack: ['Python', 'NumPy', 'Medical Imaging', '3D Volumetric Analysis'],
    githubUrl: 'https://github.com/Lakshmi-Ganesh-Mulluri',
    visualType: 'braintumor',
  },
];

export const EDUCATION = [
  {
    institution: "Vignan's Foundation for Science, Technology & Research",
    degree: 'B.Tech – Computer Science and Engineering',
    period: 'July 2023 – Present',
    score: 'CGPA: 7.0',
  },
  {
    institution: 'Sri Chaitanya Junior College',
    degree: 'Intermediate – MPC',
    period: '2021 – 2023',
    score: '80%',
  },
];

export const CERTIFICATIONS = [
  'Deloitte Cyber Job Simulation',
  'Deloitte Technology Job Simulation',
  'Cambridge Preliminary English Test (PET)',
  'Cisco Networking Fundamentals',
  'Bytexl Hackathon Appreciation Certificate',
  'Participation in web development and technology-focused hackathons',
];

export const LEADERSHIP = [
  {
    title: 'Mahotsav Student Coordinator',
    organization: "Vignan's Foundation for Science, Technology & Research",
    description:
      'Coordinated student-led technical and cultural operations during the university’s flagship Mahotsav festival, collaborating across teams to manage schedules and participant logistics.',
  },
  {
    title: 'Technical Quizzes & Competitions',
    organization: 'Collegiate & Inter-College Events',
    description:
      'Active participant in technical quizzes, coding challenges, and college-level engineering competitions.',
  },
];

export function downloadResume() {
  const resumeText = `MULLURI LAKSHMI GANESH
Computer Science & Engineering Student | Full-Stack Developer & AI Researcher
Email: ${PROFILE.email}
GitHub: ${PROFILE.github}
LinkedIn: ${PROFILE.linkedin}

SUMMARY
Computer Science and Engineering student interested in full-stack development, artificial intelligence, and building technology that solves meaningful problems.

EDUCATION
- Vignan's Foundation for Science, Technology & Research
  B.Tech – Computer Science and Engineering (July 2023 – Present) | CGPA: 7.0
- Sri Chaitanya Junior College
  Intermediate – MPC (2021 – 2023) | 80%

TECHNICAL SKILLS
- Programming: Python
- Frontend: HTML5, CSS3, React.js
- Backend: Node.js, Express.js
- Database: MongoDB
- AI & Machine Learning: NumPy, Pandas, Prompt Engineering
- Developer Tools: Git, GitHub, VS Code
- Core Concepts: DBMS, Data Structures and Algorithms

FEATURED PROJECTS
1. CareerPathAI — AI-Powered Career Guidance Platform
   Stack: React.js, Node.js, Express.js, MongoDB, Python Flask
   - Machine learning-based career prediction (Random Forest, Logistic Regression, Linear Regression, SVM)
   - Personalized career recommendations and skill analysis dashboards

2. MediCare+ — Hospital Management System
   Stack: React.js, Node.js, Express.js, MongoDB
   - Patient/doctor management, appointment scheduling, medical records, billing & pharmacy modules
   - Role-specific interfaces for doctors, patients, and administrators

3. 3D Brain Tumor Segmentation — Multi-Modal MRI Research Project (In Development)
   - NetTree-based topological merging approach, multi-modal MRI preprocessing, supervoxel segmentation
   - Evaluation with Dice Score, HD95, Precision, and Recall; 3D volumetric visualization

CERTIFICATIONS & ACHIEVEMENTS
- Deloitte Cyber Job Simulation
- Deloitte Technology Job Simulation
- Cambridge Preliminary English Test (PET)
- Cisco Networking Fundamentals
- Bytexl Hackathon Appreciation Certificate
- Mahotsav Student Coordinator & active participant in technical quizzes and hackathons
`;

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mulluri_Lakshmi_Ganesh_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
