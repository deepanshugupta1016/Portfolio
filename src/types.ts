export interface NavItem {
  name: string;
  href: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    icon?: string;
  }[];
}

export interface Project {
  title: string;
  description: string;
  features?: string[];
  technologies: string[];
  category: string;
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface Achievement {
  title: string;
  category: string;
  icon: string;
}
