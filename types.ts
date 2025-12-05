import { IconType } from 'react-icons';

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  year: string;
  image?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Skill {
  name: string;
  icon: IconType;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'DevOps' | 'Languages';
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: IconType;
}
