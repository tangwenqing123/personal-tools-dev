export interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;
  github?: string;
  date: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile';
}

export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops';
  level: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
