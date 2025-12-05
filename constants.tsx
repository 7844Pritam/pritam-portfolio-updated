import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaDocker, FaAws, FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaAndroid, FaAppStoreIos
} from 'react-icons/fa';
import { 
  SiFlutter, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiFirebase, SiMongodb, SiPostgresql, SiGraphql, SiMysql, SiDart, SiCplusplus, SiExpress, SiDjango
} from 'react-icons/si';
import { Project, Experience, Skill, SocialLink } from './types';

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/pritamksharma', icon: FaLinkedin },
  { platform: 'GitHub', url: 'https://github.com/7844pritam', icon: FaGithub },
  { platform: 'Email', url: 'mailto:pritamsharma7844@gmail.com', icon: FaEnvelope },
];

export const CONTACT_INFO = {
  phone: '+91-7800730968',
  address: 'Gomti Nagar, Lucknow',
  email: 'pritamsharma7844@gmail.com'
};

export const EXPERIENCES: Experience[] = [
  {
    company: 'Difmo Pvt. Ltd.',
    role: 'Full Stack Developer',
    period: 'Sept 2023 - Present',
    description: [
      'Contributed to complex web and mobile apps using React.js, Next.js, React Native, and Flutter.',
      'Notable projects include **Jane CJ** and **Coding of World**.',
      'Worked extensively on backend systems with Node.js, Firebase, and MongoDB.',
      'Ensured seamless integration between frontend and backend components.'
    ]
  },
  {
    company: 'Difmo Pvt. Ltd.',
    role: 'Full Stack Developer Intern',
    period: 'Feb 2023 - Aug 2023',
    description: [
      'Developed full-stack web applications using the MERN stack.',
      'Built responsive frontends with React.js and Tailwind CSS (e.g., DifmoTech Website).',
      'Implemented DSA for performance optimization.',
      'Gained hands-on experience with Node.js and Firebase.'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Jane CJ App (User Platform)',
    year: '2025',
    description: 'A cross-platform mobile app for the US market allowing users to record, upload, and monetize video content.',
    technologies: ['Flutter', 'BLoC', 'Node.js', 'REST API'],
    link: '#'
  },
  {
    title: 'Jane CJ Media App',
    year: '2025',
    description: 'News channel platform for agencies to browse and license user-uploaded content. Features secure licensing workflows.',
    technologies: ['Flutter', 'BLoC', 'Node.js', 'Android/iOS'],
    link: '#'
  },
  {
    title: 'The 8th Element Website',
    year: '2024',
    description: 'Responsive business website for a US-based healthcare consulting firm featuring case studies and appointment scheduling.',
    technologies: ['React.js', 'Tailwind CSS', 'SEO'],
    link: '#'
  },
  {
    title: 'Difwa Water Services App',
    year: '2024',
    description: 'Bulk water ordering application facilitating fast delivery for personal and business needs.',
    technologies: ['Flutter', 'Firebase', 'Google Play'],
    link: '#'
  },
  {
    title: 'Coding of World Training',
    year: '2024',
    description: 'Platform for coding internships and tutorials with a complete backend infrastructure.',
    technologies: ['Node.js', 'Express', 'MongoDB'],
    link: '#'
  },
  {
    title: 'Car Clean Plus',
    year: '2024',
    description: 'Cross-platform car wash management application.',
    technologies: ['React Native', 'Android', 'iOS'],
    link: '#'
  }
];

export const SKILLS: Skill[] = [
  // Mobile
  { name: 'Flutter', icon: SiFlutter, category: 'Mobile' },
  { name: 'Android', icon: FaAndroid, category: 'Mobile' },
  { name: 'React Native', icon: FaReact, category: 'Mobile' },
  
  // Frontend
  { name: 'React', icon: FaReact, category: 'Frontend' },
  { name: 'Next.js', icon: SiNextdotjs, category: 'Frontend' },
  { name: 'TypeScript', icon: SiTypescript, category: 'Frontend' },
  { name: 'Tailwind', icon: SiTailwindcss, category: 'Frontend' },
  
  // Backend
  { name: 'Node.js', icon: FaNodeJs, category: 'Backend' },
  { name: 'Django', icon: SiDjango, category: 'Backend' },
  { name: 'Express', icon: SiExpress, category: 'Backend' },
  { name: 'Python', icon: FaPython, category: 'Backend' },
  
  // Database
  { name: 'MongoDB', icon: SiMongodb, category: 'Database' },
  { name: 'Firebase', icon: SiFirebase, category: 'Database' },
  { name: 'PostgreSQL', icon: SiPostgresql, category: 'Database' },
  
  // DevOps/Tools
  { name: 'Docker', icon: FaDocker, category: 'DevOps' },
  { name: 'AWS', icon: FaAws, category: 'DevOps' },
  { name: 'Git', icon: FaGithub, category: 'DevOps' },
  
  // Languages
  { name: 'Java', icon: FaJava, category: 'Languages' },
  { name: 'C/C++', icon: SiCplusplus, category: 'Languages' },
  { name: 'Dart', icon: SiDart, category: 'Languages' },
];