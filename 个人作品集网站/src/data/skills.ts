import { Skill } from '../types';

export const skills: Skill[] = [
  { id: '1', name: 'React', category: 'frontend', level: 95 },
  { id: '2', name: 'TypeScript', category: 'frontend', level: 90 },
  { id: '3', name: 'Vue.js', category: 'frontend', level: 85 },
  { id: '4', name: 'Next.js', category: 'frontend', level: 88 },
  { id: '5', name: 'Tailwind CSS', category: 'frontend', level: 92 },
  { id: '6', name: 'Node.js', category: 'backend', level: 88 },
  { id: '7', name: 'Express', category: 'backend', level: 90 },
  { id: '8', name: 'Spring Boot', category: 'backend', level: 75 },
  { id: '9', name: 'MongoDB', category: 'database', level: 85 },
  { id: '10', name: 'PostgreSQL', category: 'database', level: 82 },
  { id: '11', name: 'Redis', category: 'database', level: 70 },
  { id: '12', name: 'Docker', category: 'devops', level: 80 },
  { id: '13', name: 'Git', category: 'devops', level: 90 },
  { id: '14', name: 'AWS', category: 'devops', level: 75 },
];

export const skillCategories = [
  { id: 'frontend', name: '前端开发' },
  { id: 'backend', name: '后端开发' },
  { id: 'database', name: '数据库' },
  { id: 'devops', name: 'DevOps' },
];
